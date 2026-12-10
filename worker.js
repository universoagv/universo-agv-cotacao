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
    await page.type(sel, texto, { delay: 150 });
    await sleep(4000);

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

async function selecionarPlano(page, valor) {
  return page.evaluate((v) => {
    const sel = document.querySelector('[name="tipoCota_input"]');
    if (!sel) return { ok: false };
    sel.value = v;
    sel.dispatchEvent(new Event("change", { bubbles: true }));
    sel.dispatchEvent(new Event("blur", { bubbles: true }));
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

async function cotarUmPlano(env, placa, cidade, consultor, plano) {
  let s;
  try {
    s = await abrirSessao(env);
    const dbg = { cidadeDigitada: titulo(cidade) };

    dbg.consultor = await autocomplete(s.page, "consultor_input", consultor);
    dbg.municipio = await autocomplete(s.page, "municipioCirculacao_input", titulo(cidade));
    dbg.placa = await preencherPorNome(s.page, "placa", placa);

    dbg.valores = await s.page.evaluate(() => {
      const g = (n) => {
        const el = document.querySelector('[name="' + n + '"]');
        return el ? el.value : null;
      };
      return {
        consultor: g("consultor_input"),
        consultorH: g("consultor_hinput"),
        municipio: g("municipioCirculacao_input"),
        municipioH: g("municipioCirculacao_hinput"),
        placa: g("placa")
      };
    });

    await sleep(1500);
    await clicarBotao(s.page, "Continuar");
    await sleep(8000);

    dbg.texto1 = await s.page.evaluate(() =>
      (document.body.innerText || "").replace(/\s+/g, " ").slice(0, 500)
    );

    const sel = await selecionarPlano(s.page, plano.valor);
    if (!sel.ok) return { id: plano.valor, nome: plano.nome, erro: "select ausente", dbg };

    await sleep(2000);
    await clicarBotao(s.page, "Continuar");
    await sleep(10000);

    dbg.texto2 = await s.page.evaluate(() =>
      (document.body.innerText || "").replace(/\s+/g, " ").slice(0, 500)
    );

    const v = await lerValorPlano(s.page);

    return {
      id: plano.valor,
      nome: plano.nome,
      valorMensal: v.mensal,
      adesao: v.adesao,
      coberturas: [],
      dbg
    };
  } catch (e) {
    return { id: plano.valor, nome: plano.nome, erro: e.message };
  } finally {
    if (s) await s.browser.close().catch(() => {});
  }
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

  ctx.waitUntil((async () => {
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
  })());

  return json({ ok: true, status: "pendente", jobId });
}
e, status: "pendente", jobId });
}
