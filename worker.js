import puppeteer from "@cloudflare/puppeteer";

const BASE = "https://agv.evex7.com.br";
const LOGIN = "/associacoes/login.faces";
const SIM = "/associacoes/paginas/cotacaoApi/simulacao.faces";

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

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    if (u.pathname === "/api/health") {
      const c = cred(env);
      return json({ ok: true, temLogin: !!c.login, temSenha: !!c.senha, temNavegador: !!env.BROWSER });
    }
    if (u.pathname === "/api/diag") return diag(env, u);
    if (u.pathname === "/api/cotacao") return cotacao(req, env);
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
  await page.type("#identificador", c.login, { delay: 15 });
  await Promise.all([
    page.waitForNavigation({ waitUntil: "networkidle2", timeout: 45000 }).catch(() => {}),
    page.click("button[name='botaoContinuar']")
  ]);

  await page.waitForSelector("#pwd", { timeout: 30000 });
  await page.type("#pwd", c.senha, { delay: 15 });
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
  await sleep(4000);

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
  try {
    await page.click(sel);
    await page.click(sel, { clickCount: 3 });
    await page.keyboard.press("Backspace");
    await page.type(sel, texto, { delay: 120 });
    await sleep(3500);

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
          const txt = (itens[0].textContent || "").trim().slice(0, 60);
          itens[0].click();
          return { ok: true, total: itens.length, escolhido: txt };
        }
      }
      return { ok: false, total: 0 };
    });

    await sleep(1500);
    return r;
  } catch (e) {
    return { ok: false, erro: e.message };
  }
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

async function textoPagina(page) {
  return page.evaluate(() => (document.body.innerText || "").replace(/\s+/g, " "));
}

async function listarSelects(page) {
  return page.evaluate(() => {
    const out = [];
    document.querySelectorAll("select").forEach((s) => {
      if (!s.name) return;
      out.push({
        name: s.name,
        id: s.id,
        opcoes: Array.from(s.options).map((o) => ({ v: o.value, t: (o.textContent || "").trim() })).slice(0, 12)
      });
    });
    return out;
  });
}

async function selecionarPlano(page, nome) {
  return page.evaluate((n) => {
    const selects = Array.from(document.querySelectorAll("select")).filter((s) => s.name);
    for (const sel of selects) {
      const opt = Array.from(sel.options).find((o) =>
        (o.textContent || "").toUpperCase().includes(n.toUpperCase())
      );
      if (opt) {
        sel.value = opt.value;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
        return { ok: true, select: sel.name, valor: opt.value, texto: (opt.textContent || "").trim() };
      }
    }
    return { ok: false };
  }, nome);
}

function extrairValores(texto) {
  const out = [];
  const re = /(VE[ÍI]CULO\s+LEVE\s+[A-ZÀ-Ú0-9 ]{3,30}?)[^R]{0,150}?R\$\s*([\d.]+,\d{2})/gi;
  let m;
  while ((m = re.exec(texto))) {
    const nome = m[1].trim().toUpperCase();
    if (out.some((p) => p.nome === nome)) continue;
    out.push({
      id: nome,
      nome,
      valorMensal: Number(m[2].replace(/\./g, "").replace(",", ".")),
      coberturas: []
    });
  }
  return out;
}

async function fluxoCotacao(page, placa, cidade, consultor) {
  const rel = {};

  rel.consultor = await autocomplete(page, "consultor_input", consultor);
  rel.municipio = await autocomplete(page, "municipioCirculacao_input", cidade);
  rel.placa = await preencherPorNome(page, "placa", placa);

  await sleep(1500);
  rel.continuar1 = await clicarBotao(page, "Continuar");
  await sleep(8000);
  rel.texto1 = (await textoPagina(page)).slice(0, 400);

  rel.selects = await listarSelects(page);

  const nomes = ["BÁSICO", "FLEX", "PLENO"];
  rel.selecoes = [];
  for (const n of nomes) {
    const s = await selecionarPlano(page, n);
    rel.selecoes.push({ plano: n, resultado: s });
    await sleep(3000);
    const t = await textoPagina(page);
    rel.selecoes[rel.selecoes.length - 1].texto = t.slice(0, 400);
    rel.selecoes[rel.selecoes.length - 1].valores = extrairValores(t);
  }

  rel.textoFinal = (await textoPagina(page)).slice(0, 600);
  rel.planos = extrairValores(rel.textoFinal);
  return rel;
}

async function diag(env, u) {
  const placa = (u.searchParams.get("placa") || "TZH5I83").toUpperCase();
  const cidade = u.searchParams.get("cidade") || "SAO PAULO";
  const consultor = u.searchParams.get("consultor") || "PAULO";
  const rel = { placa, cidade, consultor };
  let s;
  try {
    s = await abrirSessao(env);
    Object.assign(rel, await fluxoCotacao(s.page, placa, cidade, consultor));
  } catch (e) {
    rel.erro = e.message;
  } finally {
    if (s) await s.browser.close().catch(() => {});
  }
  return json(rel);
}

async function cotacao(req, env) {
  let body = {};
  try { body = await req.json(); } catch {}
  const placa = String(body.placa || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7);
  const cidade = String(body.cidade || "").trim();
  if (placa.length !== 7) return json({ ok: false, mensagem: "Placa invalida." }, 400);

  let planos = [];
  let s;
  try {
    s = await abrirSessao(env);
    const r = await fluxoCotacao(s.page, placa, cidade, "PAULO");
    planos = r.planos || [];
  } catch (e) {
    console.error("cotacao_falhou", e.message);
  } finally {
    if (s) await s.browser.close().catch(() => {});
  }

  if (!planos.length) {
    return json({
      ok: true,
      leadId: crypto.randomUUID(),
      planos: [],
      mensagem: "Sistema de cotacao fora do ar, um especialista vai te chamar no WhatsApp em 5 minutos."
    });
  }
  return json({ ok: true, leadId: crypto.randomUUID(), planos });
}
