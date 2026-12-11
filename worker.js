import puppeteer from "@cloudflare/puppeteer";

const BASE = "https://agv.evex7.com.br";
const LOGIN = "/associacoes/login.faces";
const SIM = "/associacoes/paginas/cotacaoApi/simulacao.faces";

const PLANOS = ["BÁSICO", "FLEX", "PLENO"];
const CONSULTORES = ["DELISANGELA", "PAULO"];

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

function json(o, status = 200) {
  return new Response(JSON.stringify(o), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...CORS }
  });
}

function cred(env) {
  return {
    login: env.COTACAO_LOGIN || env["env.COTACAO_LOGIN"] || "",
    senha: env.COTACAO_SENHA || env["env.COTACAO_SENHA"] || ""
  };
}

function titulo(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/(^|\s)\S/g, (l) => l.toUpperCase())
    .trim();
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export default {
  async fetch(req, env, ctx) {
    const u = new URL(req.url);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });

    if (u.pathname === "/api/health") {
      const c = cred(env);
      return json({
        ok: true,
        temLogin: !!c.login,
        temSenha: !!c.senha,
        temNavegador: !!env.BROWSER,
        temKV: !!env.JOBS
      });
    }
    if (u.pathname === "/api/diag") return diag(env, u);
    if (u.pathname === "/api/cotacao") return cotacao(req, env);
    if (u.pathname === "/api/contratar") return json({ ok: false, mensagem: "Contratacao pelo WhatsApp." });
    return json({ ok: false, error: "not_found" }, 404);
  }
};

async function fazerLogin(page, env) {
  const c = cred(env);
  if (!c.login || !c.senha) throw new Error("credenciais ausentes");

  await page.goto(BASE + LOGIN, { waitUntil: "networkidle2", timeout: 45000 });
  await page.type("#identificador", c.login, { delay: 20 });
  await Promise.all([
    page.waitForNavigation({ waitUntil: "networkidle2", timeout: 45000 }).catch(() => {}),
    page.click("button[name='botaoContinuar']")
  ]);

  await page.waitForSelector("#pwd", { timeout: 30000 });
  await page.type("#pwd", c.senha, { delay: 20 });
  await Promise.all([
    page.waitForNavigation({ waitUntil: "networkidle2", timeout: 45000 }).catch(() => {}),
    page.click("button[name='botaoEntrar']")
  ]);

  if (page.url().includes("login")) throw new Error("login recusado");
}

async function irParaSimulacao(page) {
  await page.goto(BASE + SIM, { waitUntil: "networkidle2", timeout: 45000 });
  await page.evaluate(() => {
    const b = Array.from(document.querySelectorAll("button, a"))
      .find((x) => /nova\s*simula/i.test(x.textContent || ""));
    if (b) b.click();
  });
  await sleep(4000);

  const ok = await page.evaluate(() => !!document.querySelector('[name="consultor_input"]'));
  if (!ok) throw new Error("tela de simulacao nao abriu");
}

async function preencherPorNome(page, nome, valor) {
  return page.evaluate((n, v) => {
    const el = document.querySelector('[name="' + n + '"]');
    if (!el) return false;
    el.focus();
    el.value = v;
    el.dispatchEvent(new Event("input", { bubbles: true }));
    el.dispatchEvent(new Event("change", { bubbles: true }));
    el.blur();
    return true;
  }, nome, valor);
}

async function autocomplete(page, inputName, texto) {
  const sel = '[name="' + inputName + '"]';
  for (let tent = 1; tent <= 3; tent++) {
    try {
      await page.click(sel);
      await page.click(sel, { clickCount: 3 });
      await page.keyboard.press("Backspace");
      await page.type(sel, texto, { delay: 100 });
      await sleep(2500);

      const r = await page.evaluate(() => {
        const seletores = [
          ".ui-autocomplete-items li",
          ".ui-autocomplete-item",
          ".ui-autocomplete-list li",
          ".ui-autocomplete-panel li"
        ];
        for (const s of seletores) {
          const itens = document.querySelectorAll(s);
          if (itens.length) {
            const lista = Array.from(itens).slice(0, 5).map((i) => (i.textContent || "").trim().slice(0, 50));
            itens[0].click();
            return { ok: true, total: itens.length, escolhido: lista[0], opcoes: lista };
          }
        }
        return { ok: false, total: 0 };
      });

      if (r.ok) {
        await sleep(800);
        return r;
      }
      await sleep(1500);
    } catch (e) {
      await sleep(1500);
    }
  }
  return { ok: false, total: 0 };
}

async function clicarBotao(page, texto) {
  return page.evaluate((t) => {
    const re = new RegExp("^\\s*" + t + "\\s*$", "i");
    const b = Array.from(document.querySelectorAll("button, a"))
      .find((x) => re.test((x.textContent || "").trim()));
    if (b) { b.click(); return true; }
    return false;
  }, texto);
}

async function selecionarPlanoPorTexto(page, trecho) {
  const info = await page.evaluate((t) => {
    const sel = document.querySelector('[name="tipoCota_input"]');
    if (!sel) return { ok: false, motivo: "select ausente" };
    const opcoes = Array.from(sel.options).map((o) => ({ v: o.value, t: (o.textContent || "").trim() }));
    const opt = Array.from(sel.options).find((o) => (o.textContent || "").toUpperCase().includes(t.toUpperCase()));
    if (!opt) return { ok: false, motivo: "opcao nao encontrada", opcoes };
    return { ok: true, valor: opt.value, texto: (opt.textContent || "").trim(), opcoes };
  }, trecho);

  if (!info.ok) return info;

  try {
    await page.select('[name="tipoCota_input"]', info.valor);
  } catch (e) {
    return { ok: false, motivo: "page.select falhou: " + e.message, opcoes: info.opcoes };
  }

  await sleep(1000);
  return info;
}

async function lerCoberturas(page) {
  return page.evaluate(() => {
    const itens = Array.from(document.querySelectorAll(".ui-datalist-item"));
    return itens
      .map((e) => (e.textContent || "").replace(/\s+/g, " ").trim())
      .filter((t) => t.length > 2)
      .slice(0, 30);
  });
}

async function lerValorPlano(page) {
  return page.evaluate(() => {
    const t = (document.body.innerText || "").replace(/\s+/g, " ");
    const mensal = t.match(/Valor mensal estimado\s*R\$\s*([\d.]+,\d{2})/i);
    const adesao = t.match(/Participa[çc][ãa]o em evento\s*R\$\s*([\d.]+,\d{2})/i);
    const num = (s) => (s ? Number(s.replace(/\./g, "").replace(",", ".")) : null);
    return {
      mensal: mensal ? num(mensal[1]) : null,
      adesao: adesao ? num(adesao[1]) : null
    };
  });
}

async function fluxoPlano(page, placa, cidade, consultor, nomePlano) {
  await irParaSimulacao(page);

  const dbg = { cidadeDigitada: titulo(cidade), plano: nomePlano, consultorTentado: consultor };

  dbg.consultor = await autocomplete(page, "consultor_input", consultor);
  dbg.municipio = await autocomplete(page, "municipioCirculacao_input", titulo(cidade));
  dbg.placa = await preencherPorNome(page, "placa", placa);

  await sleep(800);
  await clicarBotao(page, "Continuar");
  await sleep(5000);

  const sel = await selecionarPlanoPorTexto(page, nomePlano);
  dbg.selecao = sel;
  if (!sel.ok) return { nome: nomePlano, erro: sel.motivo, dbg };

  await sleep(1500);
  const coberturas = await lerCoberturas(page);

  await clicarBotao(page, "Continuar");
  await sleep(6000);

  const v = await lerValorPlano(page);

  return {
    id: sel.valor,
    nome: sel.texto.toUpperCase(),
    valorMensal: v.mensal,
    adesao: v.mensal,
    coberturas: coberturas,
    dbg
  };
}

async function cotarTodos(env, placa, cidade) {
  if (!env.BROWSER) throw new Error("binding BROWSER ausente");

  const browser = await puppeteer.launch(env.BROWSER);

  try {
    const paginas = [];
    for (let i = 0; i < PLANOS.length; i++) {
      const p = await browser.newPage();
      await p.setViewport({ width: 1366, height: 900 });
      paginas.push(p);
    }

    await fazerLogin(paginas[0], env);

    const resultados = await Promise.all(
      PLANOS.map(async (nomePlano, i) => {
        const page = paginas[i];
        let ultimo = null;

        for (const consultor of CONSULTORES) {
          try {
            ultimo = await fluxoPlano(page, placa, cidade, consultor, nomePlano);
            if (ultimo.valorMensal) return ultimo;

            const semCidade = ultimo.dbg && ultimo.dbg.municipio && ultimo.dbg.municipio.total === 0;
            if (!semCidade) return ultimo;
          } catch (e) {
            ultimo = { nome: nomePlano, erro: e.message };
          }
        }

        return ultimo || { nome: nomePlano, erro: "falhou" };
      })
    );

    return resultados;
  } finally {
    await browser.close().catch(() => {});
  }
}

async function diag(env, u) {
  const placa = (u.searchParams.get("placa") || "TZH5I83").toUpperCase();
  const cidade = u.searchParams.get("cidade") || "SAO PAULO";
  const rel = { placa, cidade };
  try {
    rel.resultados = await cotarTodos(env, placa, cidade);
    rel.planos = rel.resultados.filter((p) => p.valorMensal);
  } catch (e) {
    rel.erro = e.message;
  }
  return json(rel);
}

async function cotacao(req, env) {
  let body = {};
  try { body = await req.json(); } catch {}
  const placa = String(body.placa || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7);
  const cidade = String(body.cidade || "").trim();
  if (placa.length !== 7) return json({ ok: false, mensagem: "Placa invalida." }, 400);
  if (cidade.length < 2) return json({ ok: false, mensagem: "Cidade invalida." }, 400);

  let planos = [];
  let erro = null;
  try {
    const r = await cotarTodos(env, placa, cidade);
    planos = r.filter((p) => p.valorMensal);
  } catch (e) {
    erro = e.message;
    console.error("cotacao_falhou", e.message);
  }

  if (!planos.length) {
    return json({
      ok: true,
      leadId: crypto.randomUUID(),
      planos: [],
      erro: erro,
      mensagem: "Sistema de cotacao fora do ar, um especialista vai te chamar no WhatsApp em 5 minutos."
    });
  }

  return json({ ok: true, leadId: crypto.randomUUID(), planos });
}
