import puppeteer from "@cloudflare/puppeteer";

const BASE = "https://agv.evex7.com.br";
const LOGIN = "/associacoes/login.faces";
const SIM = "/associacoes/paginas/cotacaoApi/simulacao.faces";

const PLANOS = [
  { valor: "374", nome: "VEÍCULO LEVE BÁSICO" },
  { valor: "376", nome: "VEÍCULO LEVE FLEX" },
  { valor: "378", nome: "VEÍCULO LEVE PLENO" }
];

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
          itens[0].click();
          return { ok: true, total: itens.length };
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

async function temSelectPlano(page) {
  return page.evaluate(() => !!document.querySelector('[name="tipoCota_input"]'));
}

async function selecionarPlano(page, valor) {
  return page.evaluate((v) => {
    const sel = document.querySelector('[name="tipoCota_input"]');
    if (!sel) return { ok: false };
    sel.value = v;
    sel.dispatchEvent(new Event("change", { bubbles: true }));
    return { ok: true };
  }, valor);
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

async function voltarParaPlanos(page, rel) {
  await clicarBotao(page, "Voltar");
  await sleep(8000);

  if (await temSelectPlano(page)) return true;

  await clicarBotao(page, "Continuar");
  await sleep(8000);

  const ok = await temSelectPlano(page);
  if (!ok && rel) {
    rel.selectsAposVoltar = await page.evaluate(() =>
      Array.from(document.querySelectorAll("select")).map((s) => s.name).filter(Boolean)
    );
    rel.textoAposVoltar = await page.evaluate(() =>
      (document.body.innerText || "").replace(/\s+/g, " ").slice(0, 300)
    );
  }
  return ok;
}

async function fluxoCotacao(page, placa, cidade, consultor) {
  const rel = {};

  rel.consultor = await autocomplete(page, "consultor_input", consultor);
  rel.municipio = await autocomplete(page, "municipioCirculacao_input", cidade);
  rel.placa = await preencherPorNome(page, "placa", placa);

  await sleep(1500);
  rel.continuar1 = await clicarBotao(page, "Continuar");
  await sleep(8000);

  const planos = [];
  for (const p of PLANOS) {
    if (!(await temSelectPlano(page))) {
      if (!(await voltarParaPlanos(page, rel))) {
        rel.parouEm = p.nome;
        break;
      }
    }

    const sel = await selecionarPlano(page, p.valor);
    if (!sel.ok) { rel.parouEm = p.nome; break; }
    await sleep(6000);

    const v = await lerValorPlano(page);
    planos.push({
      id: p.valor,
      nome: p.nome,
      valorMensal: v.mensal,
      adesao: v.adesao,
      coberturas: []
    });
  }

  rel.planos = planos;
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
    planos = (r.planos || []).filter((p) => p.valorMensal);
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
