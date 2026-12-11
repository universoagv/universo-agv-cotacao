import puppeteer from "@cloudflare/puppeteer";

const BASE = "https://agv.evex7.com.br";
const LOGIN = "/associacoes/login.faces";
const SIM = "/associacoes/paginas/cotacaoApi/simulacao.faces";

const PLANOS = ["BÁSICO", "FLEX", "PLENO"];

const ADESAO_PADRAO = 4022.85;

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
    .replace(/(^|\\s)\\S/g, (l) => l.toUpperCase())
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
    if (u.pathname === "/api/cotacao") return cotacao(req, env, ctx);
    if (u.pathname === "/api/contratar") return json({ ok: false, mensagem: "Contratacao pelo WhatsApp." });
    return json({ ok: false, error: "not_found" }, 404);
  }
};

async function abrirSessao(env) {
  const c = cred(env);
  if (!c.login || !c.senha) throw new Error("credenciais ausentes");
  if (!env.BROWSER) throw new Error("binding BROWSER ausente");

  const browser = await puppeteer.launch(env.BROWSER);
  const page = await browser.newPage();
  await page.setViewport({ width: 1366, height: 900 });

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

  await page.goto(BASE + SIM, { waitUntil: "networkidle2", timeout: 45000 });
  await page.evaluate(() => {
    const b = Array.from(document.querySelectorAll("button, a"))
      .find((x) => /nova\s*simula/i.test(x.textContent || ""));
    if (b) b.click();
  });
  await sleep(5000);

  const temCampo = await page.evaluate(() => !!document.querySelector('[name="consultor_input"]'));
  if (!temCampo) throw new Error("tela de simulacao nao abriu");

  return { browser, page };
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

async function lerValorPlano(page) {
  return page.evaluate(() => {
    const t = (document.body.innerText || "").replace(/\s+/g, " ");
    const mensal = t.match(/Valor mensal estimado\s*R\$\s*([\d.]+,\d{2})/i);
    const adesao = t.match(/Participa[çc][ãa]o em evento\s*R\$\s*([\d.]+,\d{2})/i);
    const num = (s) => (s ? Number(s.replace(/\\./g, "").replace(",", ".")) : null);
    return {
      mensal: mensal ? num(mensal[1]) : null,
      adesao: adesao ? num(adesao[1]) : null
    };
  });
}

async function lerCoberturas(page) {
  return page.evaluate(() => {
    const linhas = (document.body.innerText || "").split("\n").map((l) => l.trim()).filter(Boolean);
    const i = linhas.findIndex((l) => /Produtos inclu[íi]dos/i.test(l));
    if (i < 0) return [];
    const out = [];
    for (let j = i + 1; j < linhas.length; j++) {
      const l = linhas[j];
      if (/Selecione os produtos adicionais/i.test(l)) break;
      if (l.length > 2) out.push(l);
    }
    return out.slice(0, 25);
  });
}

async function tentarCotar(env, placa, cidade, consultor, nomePlano) {
  let s;
  try {
    s = await abrirSessao(env);
    const dbg = { cidadeDigitada: titulo(cidade), plano: nomePlano };

    dbg.consultor = await autocomplete(s.page, "consultor_input", consultor);
    dbg.municipio = await autocomplete(s.page, "municipioCirculacao_input", titulo(cidade));
    dbg.placa = await preencherPorNome(s.page, "placa", placa);

    await sleep(800);
    await clicarBotao(s.page, "Continuar");
    await sleep(5000);

    const sel = await selecionarPlanoPorTexto(s.page, nomePlano);
    dbg.selecao = sel;
    if (!sel.ok) return { nome: nomePlano, erro: sel.motivo, dbg };

    await sleep(1500);
    const coberturas = await lerCoberturas(s.page);

    await clicarBotao(s.page, "Continuar");
    await sleep(6000);

    const v = await lerValorPlano(s.page);

    return {
      id: sel.valor,
      nome: sel.texto.toUpperCase(),
      valorMensal: v.mensal,
      adesao: v.adesao || ADESAO_PADRAO,
      coberturas: coberturas,
      dbg
    };
  } catch (e) {
    return { nome: nomePlano, erro: e.message };
  } finally {
    if (s) await s.browser.close().catch(() => {});
  }
}

async function cotarUmPlano(env, placa, cidade, consultor, nomePlano) {
  let ultimo = null;
  for (let t = 1; t <= 2; t++) {
    ultimo = await tentarCotar(env, placa, cidade, consultor, nomePlano);
    if (ultimo.valorMensal) return ultimo;
    await sleep(2000);
  }
  return ultimo;
}

async function cotarTodos(env, placa, cidade, consultor) {
  return await Promise.all(
    PLANOS.map((p) => cotarUmPlano(env, placa, cidade, consultor, p))
  );
}

async function diag(env, u) {
  const placa = (u.searchParams.get("placa") || "TZH5I83").toUpperCase();
  const cidade = u.searchParams.get("cidade") || "SAO PAULO";
  const consultor = u.searchParams.get("consultor") || "PAULO";
  const rel = { placa, cidade, consultor };
  try {
    rel.resultados = await cotarTodos(env, placa, cidade, consultor);
    rel.planos = rel.resultados.filter((p) => p.valorMensal);
  } catch (e) {
    rel.erro = e.message;
  }
  return json(rel);
}

async function cotacao(req, env, ctx) {
  const u = new URL(req.url);

  if (req.method === "GET") {
    const id = u.searchParams.get("id");
    if (!id) return json({ ok: false, mensagem: "id ausente" }, 400);
    if (!env.JOBS) return json({ ok: false, mensagem: "KV JOBS ausente" }, 500);
    const data = await env.JOBS.get("job:" + id, "json");
    if (!data) return json({ ok: true, status: "pendente" });
    return json(data);
  }

  let body = {};
  try { body = await req.json(); } catch {}
  const placa = String(body.placa || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7);
  const cidade = String(body.cidade || "").trim();
  if (placa.length !== 7) return json({ ok: false, mensagem: "Placa invalida." }, 400);
  if (cidade.length < 2) return json({ ok: false, mensagem: "Cidade invalida." }, 400);
  if (!env.JOBS) return json({ ok: false, mensagem: "KV JOBS ausente" }, 500);

  const jobId = crypto.randomUUID();

  let planos = [];
  let erro = null;
  try {
    const r = await cotarTodos(env, placa, cidade, "PAULO");
    planos = r.filter((p) => p.valorMensal);
  } catch (e) {
    erro = e.message;
    console.error("cotacao_falhou", e.message);
  }

  const resultado = planos.length
    ? { ok: true, status: "pronto", leadId: jobId, planos }
    : {
        ok: true,
        status: "pronto",
        leadId: jobId,
        planos: [],
        erro: erro,
        mensagem: "Sistema de cotacao fora do ar, um especialista vai te chamar no WhatsApp em 5 minutos."
      };

  try {
    await env.JOBS.put("job:" + jobId, JSON.stringify(resultado), { expirationTtl: 900 });
  } catch (e) {
    console.error("kv_put_falhou", e.message);
  }

  return json({ ok: true, status: "pendente", jobId });
}
