import puppeteer from "@cloudflare/puppeteer";

const BASE = "https://agv.evex7.com.br";
const LOGIN = "/associacoes/login.faces";
const SIM = "/associacoes/paginas/cotacaoApi/simulacao.faces";

const CONSULTORES = ["DELISANGELA", "PAULO"];

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, X-Key"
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
    if (u.pathname === "/api/diag-veiculo") {
      const k = u.searchParams.get("key") || req.headers.get("X-Key") || "";
      if (!env.CONTRATAR_KEY || k !== env.CONTRATAR_KEY) {
        return json({ ok: false, error: "unauthorized" }, 401);
      }
      return diagVeiculo(env, u);
    }
    if (u.pathname === "/api/diag-adesao") return diagAdesao(env, u);
    if (u.pathname === "/api/cotacao") return cotacao(req, env);
    if (u.pathname === "/api/contratar" && req.method === "POST") return contratar(req, env);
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

async function autocomplete(page, inputName, texto, uf) {
  const sel = '[name="' + inputName + '"]';
  const normalizar = (s) =>
    String(s || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z]/g, "");

  const alvo = normalizar(texto);
  const ufNorm = String(uf || "").toLowerCase();

  const tentativas = [texto];
  if (texto.length > 4) tentativas.push(texto.slice(0, 4));

  for (const tentativa of tentativas) {
    for (let t = 1; t <= 2; t++) {
      try {
        await page.click(sel);
        await page.click(sel, { clickCount: 3 });
        await page.keyboard.press("Backspace");
        await page.type(sel, tentativa, { delay: 100 });
        await sleep(2500);

        const r = await page.evaluate((alvoNorm, ufNorm) => {
          const norm = (s) =>
            String(s || "")
              .toLowerCase()
              .normalize("NFD")
              .replace(/[\u0300-\u036f]/g, "")
              .replace(/[^a-z]/g, "");

          const seletores = [
            ".ui-autocomplete-items li",
            ".ui-autocomplete-item",
            ".ui-autocomplete-list li",
            ".ui-autocomplete-panel li"
          ];

          for (const s of seletores) {
            const itens = Array.from(document.querySelectorAll(s));
            if (!itens.length) continue;

            const lista = itens.slice(0, 8).map((i) => (i.textContent || "").trim().slice(0, 50));
            let escolhido = itens.find((i) => norm(i.textContent).startsWith(alvoNorm) && ufNorm && norm(i.textContent).endsWith(ufNorm));
            if (!escolhido) escolhido = itens.find((i) => norm(i.textContent).startsWith(alvoNorm));
            if (!escolhido) escolhido = itens[0];

            const textoEscolhido = (escolhido.textContent || "").trim().slice(0, 50);
            escolhido.click();

            return { ok: true, total: itens.length, escolhido: textoEscolhido, opcoes: lista };
          }

          return { ok: false, total: 0 };
        }, alvo, ufNorm);

        if (r.ok) {
          await sleep(800);
          return r;
        }
        await sleep(1200);
      } catch (e) {
        await sleep(1200);
      }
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

async function lerCoberturas(page) {
  return page.evaluate(() => {
    const itens = Array.from(document.querySelectorAll(".ui-datalist-item"));
    return itens
      .map((e) => (e.textContent || "").replace(/\s+/g, " ").trim())
      .filter((t) => t.length > 2)
      .slice(0, 30);
  });
}

async function lerErro(page) {
  return page.evaluate(() => {
    const seletores = [
      ".ui-messages-error",
      ".ui-message-error",
      ".ui-growl-message"
    ];
    for (const seletor of seletores) {
      const mensagens = Array.from(document.querySelectorAll(seletor))
        .map((el) => (el.textContent || "").replace(/\s+/g, " ").trim())
        .filter(Boolean);
      if (mensagens.length) return mensagens.join("; ");
    }
    return "";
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

async function lerOpcoesPlano(page) {
  const todas = await page.evaluate(() => {
    const sel = document.querySelector('[name="tipoCota_input"]');
    if (!sel) return [];
    return Array.from(sel.options)
      .filter((o) => o.value)
      .map((o) => ({ v: o.value, t: (o.textContent || "").trim() }));
  });

  return todas.filter((o) => {
    const t = (o.t || "").toUpperCase();
    if (t.includes("PARTICIPA")) return false;
    if (t.includes("ROUBO E FURTO")) return false;
    return true;
  });
}

async function selecionarPorValor(page, valor) {
  try {
    await page.select('[name="tipoCota_input"]', valor);
    await sleep(1000);
    return { ok: true, valor: valor };
  } catch (e) {
    return { ok: false, motivo: e.message };
  }
}

async function detectarOpcoesVeiculo(page) {
  return page.evaluate(() => {
    const out = [];
    const vistos = new Set();
    const add = (id, label, origem, campo) => {
      const t = String(label || "").replace(/\s+/g, " ").trim();
      if (!t || t.length < 3) return;
      if (/^(selecione|escolha|--)/i.test(t)) return;
      const key = String(id || "") + "|" + t.toLowerCase();
      if (vistos.has(key)) return;
      vistos.add(key);
      out.push({ id: String(id == null ? "" : id), label: t, origem, campo: campo || "" });
    };

    document.querySelectorAll("select").forEach((sel) => {
      const nome = (sel.name || "") + " " + (sel.id || "");
      if (/tipoCota/i.test(nome)) return;
      const opts = Array.from(sel.options || []).filter((o) => o.value);
      if (!opts.length) return;
      const parece = /modelo|veic|vers|fipe|marca|ano/i.test(nome) ||
        opts.some((o) => /\b(19|20)\d{2}\b/.test(o.textContent || ""));
      if (!parece) return;
      opts.forEach((o) => add(o.value, o.textContent, "select", sel.name));
    });

    document.querySelectorAll("input[type=radio]").forEach((r) => {
      const lab = r.id ? document.querySelector('label[for="' + r.id + '"]') : null;
      const cont = r.closest("label") || r.closest("td") || r.closest("div");
      const txt = (lab ? lab.textContent : "") || (cont ? cont.textContent : "") || r.value;
      add(r.value, txt, "radio", r.name);
    });

    [".ui-datalist-item", ".ui-selectonelistbox-item", ".ui-selectlistbox-item",
     ".ui-autocomplete-item", ".ui-dialog tbody tr", "table tbody tr"].forEach((s) => {
      document.querySelectorAll(s).forEach((el2) => {
        const txt = (el2.textContent || "").replace(/\s+/g, " ").trim();
        if (txt.length < 4 || txt.length > 160) return;
        if (!/\b(19|20)\d{2}\b/.test(txt) && !/fipe/i.test(txt) &&
            !/honda|yamaha|toyota|volks|chevrolet|fiat|ford|renault|hyundai|jeep|nissan|moto/i.test(txt)) return;
        add(txt, txt, "item", s);
      });
    });

    return out.slice(0, 40);
  });
}

async function selecionarOpcaoVeiculo(page, alvo) {
  const ok = await page.evaluate((a) => {
    const norm = (s) => String(s || "").toLowerCase().normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
    const alvoId = String(a.id || "");
    const alvoTxt = norm(a.label || "");

    for (const sel of Array.from(document.querySelectorAll("select"))) {
      const nome = (sel.name || "") + " " + (sel.id || "");
      if (/tipoCota/i.test(nome)) continue;
      const opt = Array.from(sel.options || []).find((o) =>
        (alvoId && o.value === alvoId) || (alvoTxt && norm(o.textContent) === alvoTxt));
      if (opt) {
        sel.value = opt.value;
        sel.dispatchEvent(new Event("change", { bubbles: true }));
        return { ok: true, tipo: "select", texto: (opt.textContent || "").trim() };
      }
    }

    for (const r of Array.from(document.querySelectorAll("input[type=radio]"))) {
      const lab = r.id ? document.querySelector('label[for="' + r.id + '"]') : null;
      const cont = r.closest("label") || r.closest("td") || r.closest("div");
      const txt = (lab ? lab.textContent : "") || (cont ? cont.textContent : "") || r.value;
      if ((alvoId && r.value === alvoId) || (alvoTxt && norm(txt) === alvoTxt)) {
        r.click();
        return { ok: true, tipo: "radio", texto: String(txt).trim().slice(0, 80) };
      }
    }

    const itens = Array.from(document.querySelectorAll(
      ".ui-datalist-item, .ui-selectonelistbox-item, .ui-selectlistbox-item, .ui-autocomplete-item, .ui-dialog tbody tr, table tbody tr"));
    for (const el2 of itens) {
      const txt = (el2.textContent || "").replace(/\s+/g, " ").trim();
      if (!txt) continue;
      if (alvoTxt && norm(txt) === alvoTxt) {
        (el2.querySelector("a, button") || el2).click();
        return { ok: true, tipo: "item", texto: txt.slice(0, 80) };
      }
    }
    return { ok: false };
  }, alvo);
  if (ok.ok) await sleep(2500);
  return ok;
}

async function diagVeiculo(env, u) {
  const placa = (u.searchParams.get("placa") || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7);
  const cidade = u.searchParams.get("cidade") || "";
  const uf = (u.searchParams.get("uf") || "").toUpperCase().slice(0, 2);
  const rel = { placa, cidade, uf };
  if (placa.length !== 7) {
    rel.erro = "use ?placa=ABC1D23&cidade=SAO PAULO&uf=SP";
    return json(rel);
  }

  let browser;
  try {
    browser = await puppeteer.launch(env.BROWSER);
    const page = await browser.newPage();
    await page.setViewport({ width: 1366, height: 900 });
    await fazerLogin(page, env);
    await irParaSimulacao(page);
    rel.consultor = await autocomplete(page, "consultor_input", CONSULTORES[0]);
    rel.municipio = await autocomplete(page, "municipioCirculacao_input", titulo(cidade), uf);
    rel.placaPreenchida = await preencherPorNome(page, "placa", placa);
    await sleep(800);
    await clicarBotao(page, "Continuar");
    await sleep(6000);
    rel.opcoesPlano = await lerOpcoesPlano(page);
    rel.veiculos = await detectarOpcoesVeiculo(page);
    rel.erroPagina = await lerErro(page);
    rel.selects = await page.evaluate(() => Array.from(document.querySelectorAll("select")).map((s) => ({
      name: s.name || "", id: s.id || "",
      options: Array.from(s.options || []).slice(0, 20).map((o) => ({ v: o.value, t: (o.textContent || "").trim().slice(0, 60) }))
    })));
    rel.radios = await page.evaluate(() => Array.from(document.querySelectorAll("input[type=radio]")).slice(0, 30).map((r) => {
      const lab = r.id ? document.querySelector('label[for="' + r.id + '"]') : null;
      return { name: r.name || "", value: r.value || "", label: lab ? (lab.textContent || "").trim().slice(0, 80) : "" };
    }));
    rel.listas = await page.evaluate(() => Array.from(document.querySelectorAll(
      ".ui-datalist-item, .ui-selectonelistbox-item, .ui-selectlistbox-item, table tbody tr"))
      .slice(0, 30).map((e) => (e.textContent || "").replace(/\s+/g, " ").trim().slice(0, 120)));
    rel.dialogos = await page.evaluate(() => Array.from(document.querySelectorAll(".ui-dialog"))
      .slice(0, 5).map((e) => (e.textContent || "").replace(/\s+/g, " ").trim().slice(0, 400)));
    rel.texto = await page.evaluate(() => (document.body.innerText || "").replace(/\s+/g, " ").slice(0, 2500));
  } catch (e) {
    rel.erro = e.message;
  } finally {
    if (browser) await browser.close().catch(() => {});
  }
  return json(rel);
}

async function fluxoPlano(page, placa, cidade, uf, consultor, indice, veiculo) {
  await irParaSimulacao(page);

  const dbg = { cidadeDigitada: titulo(cidade), indice: indice, consultorTentado: consultor };

  dbg.consultor = await autocomplete(page, "consultor_input", consultor);
  dbg.municipio = await autocomplete(page, "municipioCirculacao_input", titulo(cidade), uf);
  dbg.placa = await preencherPorNome(page, "placa", placa);

  await sleep(800);
  await clicarBotao(page, "Continuar");
  await sleep(5000);

  let opcoes = await lerOpcoesPlano(page);
  if (!opcoes.length) {
    const veiculos = await detectarOpcoesVeiculo(page);
    dbg.veiculosDetectados = veiculos;
    if (veiculos.length) {
      if (!veiculo && veiculos.length > 1) return { erro: "selecao_necessaria", opcoes: veiculos, dbg };
      const alvo = veiculo || veiculos[0];
      dbg.selecaoVeiculo = await selecionarOpcaoVeiculo(page, alvo);
      dbg.veiculoEscolhido = alvo.label;
      await sleep(1500);
      await clicarBotao(page, "Continuar");
      await sleep(5000);
      opcoes = await lerOpcoesPlano(page);
    }
  }
  dbg.opcoes = opcoes;

  if (!opcoes.length) {
    const motivo = await lerErro(page);
    dbg.erroPagina = motivo;
    return { nome: "plano " + (indice + 1), erro: motivo || "sem planos disponiveis", dbg };
  }

  if (indice >= opcoes.length) return null;

  const opt = opcoes[indice];
  const sel = await selecionarPorValor(page, opt.v);
  dbg.selecao = sel;
  if (!sel.ok) return { nome: opt.t, erro: sel.motivo, dbg };

  await sleep(1500);
  const coberturas = await lerCoberturas(page);

  await clicarBotao(page, "Continuar");
  await sleep(6000);

  const v = await lerValorPlano(page);

  return {
    id: opt.v,
    nome: opt.t.toUpperCase(),
    valorMensal: v.mensal,
    adesao: v.mensal,
    coberturas: coberturas,
    dbg: dbg
  };
}

async function cotarTodos(env, placa, cidade, uf, veiculo) {
  if (!env.BROWSER) throw new Error("binding BROWSER ausente");

  const browser = await puppeteer.launch(env.BROWSER);

  try {
    const primeira = await browser.newPage();
    await primeira.setViewport({ width: 1366, height: 900 });
    await fazerLogin(primeira, env);
    try { await primeira.close(); } catch (e) {}

    const resultados = [];
    let selecao = null;
    for (let i = 0; i < 3; i++) {
      const page = await browser.newPage();
      await page.setViewport({ width: 1366, height: 900 });

      let r = null;
      try {
        for (const consultor of CONSULTORES) {
          try {
            r = await fluxoPlano(page, placa, cidade, uf, consultor, i, veiculo);
            if (r && r.erro === "selecao_necessaria") { selecao = r.opcoes; break; }
            if (r === null) break;
            if (r.valorMensal) break;
            const semCidade = r.dbg && r.dbg.municipio && r.dbg.municipio.total === 0;
            if (!semCidade) break;
          } catch (e) {
            r = { nome: "plano " + (i + 1), erro: e.message };
          }
        }
      } finally {
        try { await page.close(); } catch (e) {}
      }

      if (selecao) break;
      if (r === null) break;
      resultados.push(r);
    }

    return { resultados, selecao };
  } finally {
    try { await browser.close(); } catch (e) {}
  }
}

async function diag(env, u) {
  const placa = (u.searchParams.get("placa") || "TZH5I83").toUpperCase();
  const cidade = u.searchParams.get("cidade") || "SAO PAULO";
  const uf = (u.searchParams.get("uf") || "").toUpperCase();
  const rel = { placa, cidade, uf };
  try {
    const saida = await cotarTodos(env, placa, cidade, uf, null);
    rel.resultados = saida.resultados;
    rel.selecao = saida.selecao;
    rel.planos = rel.resultados.filter((p) => p.valorMensal);
  } catch (e) {
    rel.erro = e.message;
  }
  return json(rel);
}

async function hashMeta(text) {
  const clean = String(text).toLowerCase().trim();
  const data = new TextEncoder().encode(clean);
  const buf = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function enviarMeta(eventName, dados, env) {
  if (!env.DATASET_ID || !env.META_ACCESS_TOKEN) return { ok: false, motivo: "meta nao configurado" };

  const blocklist = String(env.TEST_BLOCKLIST || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  const email = String(dados.email || "").toLowerCase().trim();
  const tel = String(dados.telefone || "").replace(/\D/g, "");

  if (blocklist.includes(email) || blocklist.includes(tel) || blocklist.includes("55" + tel)) {
    return { ok: false, motivo: "blocklist" };
  }

  const user_data = {};
  if (tel) {
    let n = tel;
    if (!n.startsWith("55")) n = "55" + n;
    user_data.ph = await hashMeta(n);
  }
  if (email && email.indexOf("@") !== -1) user_data.em = await hashMeta(email);
  if (dados.nome) {
    const p = String(dados.nome).trim().split(" ");
    if (p[0]) user_data.fn = await hashMeta(p[0]);
    if (p.length > 1) user_data.ln = await hashMeta(p.slice(1).join(" "));
  }
  if (dados.cidade) user_data.ct = await hashMeta(dados.cidade);
  if (dados.estado) user_data.st = await hashMeta(dados.estado);
  if (dados.leadId) user_data.external_id = await hashMeta(String(dados.leadId));

  const eventId = eventName + "_" + (dados.leadId || email || tel || crypto.randomUUID());

  const evento = {
    event_name: eventName,
    event_id: eventId,
    event_time: Math.floor(Date.now() / 1000),
    action_source: "system_generated",
    user_data: user_data,
    custom_data: { value: Number(dados.valor || 0), currency: "BRL" }
  };

  const payload = { data: [evento], access_token: env.META_ACCESS_TOKEN };
  if (env.TEST_EVENT_CODE) payload.test_event_code = env.TEST_EVENT_CODE;

  try {
    const res = await fetch("https://graph.facebook.com/v25.0/" + env.DATASET_ID + "/events", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    return { ok: res.ok, status: res.status };
  } catch (e) {
    return { ok: false, erro: e.message };
  }
}

async function salvarHeaven(dados, env) {
  if (!env.HEAVEN_API_TOKEN) return { ok: false, motivo: "heaven nao configurado" };

  const url = env.HEAVEN_API_URL || "https://api.heavensender.com.br/api/crm/kanban/leads";

  const tel = String(dados.whatsapp || "").replace(/\D/g, "");
  const phoneNumber = tel ? (tel.startsWith("55") ? tel : "55" + tel) : "";

  const body = {
    name: dados.nome || "",
    phoneNumber: phoneNumber,
    email: dados.email || "",
    message: dados.mensagem || "Cotacao online pelo site",
    customFields: {
      "732": dados.cidade || "",
      "733": dados.modelo || "",
      "747": dados.placa || "",
      "748": dados.email || ""
    }
  };

  if (dados.metaId) body.MetaID = dados.metaId;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + env.HEAVEN_API_TOKEN
      },
      body: JSON.stringify(body)
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok, status: res.status, data: data };
  } catch (e) {
    return { ok: false, erro: e.message };
  }
}

async function diagAdesao(env, u) {
  const linha = Number(u.searchParams.get("linha") || "0");
  const cpf = (u.searchParams.get("cpf") || "").replace(/\D/g, "");
  const rel = { linha: linha, cpfInformado: cpf.length > 0, passos: [] };
  let browser;

  try {
    browser = await puppeteer.launch(env.BROWSER);
    const page = await browser.newPage();
    await page.setViewport({ width: 1366, height: 900 });

    await fazerLogin(page, env);
    rel.passos.push("login ok");

    await page.goto(BASE + SIM, { waitUntil: "networkidle2", timeout: 45000 });
    await sleep(4000);

    const seletor = "#tabelaResultado\\:" + linha + "\\:btnAdesaoOcr";
    await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      if (el) el.click();
    }, seletor);
    await sleep(8000);
    rel.passos.push("adesao aberta");

    if (cpf) {
      const okCpf = await page.evaluate((v) => {
        const el = document.querySelector('[name="j_idt3167:cpfCnpjCliente"]');
        if (!el) return false;
        el.focus();
        el.value = v;
        el.dispatchEvent(new Event("input", { bubbles: true }));
        el.dispatchEvent(new Event("change", { bubbles: true }));
        el.blur();
        return true;
      }, cpf);
      rel.cpfPreenchido = okCpf;
      await sleep(1500);
    }

    const okPlano = await page.evaluate(() => {
      const sel = document.querySelector('[name="cotacaoCotaValores_input"]');
      if (!sel) return { ok: false };
      const opt = Array.from(sel.options).find((o) => o.value);
      if (!opt) return { ok: false };
      sel.value = opt.value;
      sel.dispatchEvent(new Event("change", { bubbles: true }));
      return { ok: true, valor: opt.value, texto: (opt.textContent || "").trim().slice(0, 60) };
    });
    rel.planoSelecionado = okPlano;
    await sleep(1500);

    const clicou = await page.evaluate(() => {
      const b = Array.from(document.querySelectorAll("button, a"))
        .find((x) => /^\s*continuar\s*$/i.test((x.textContent || "").trim()));
      if (b) { b.click(); return true; }
      return false;
    });
    rel.clicouContinuar = clicou;
    await sleep(10000);

    rel.textoDepois = await page.evaluate(() =>
      (document.body.innerText || "").replace(/\s+/g, " ").slice(0, 1200)
    );

    rel.erros = await page.evaluate(() => {
      const out = [];
      document.querySelectorAll(".ui-messages-error-summary, .ui-message-error-detail, .ui-messages-error-detail").forEach((e) => {
        const t = (e.textContent || "").trim();
        if (t) out.push(t);
      });
      return out;
    });

  } catch (e) {
    rel.erro = e.message;
  } finally {
    if (browser) await browser.close().catch(() => {});
  }

  return json(rel);
}

async function contratar(req, env) {
  const u = new URL(req.url);
  const chave = u.searchParams.get("key") || req.headers.get("x-key") || "";

  if (!env.CONTRATAR_KEY || chave !== env.CONTRATAR_KEY) {
    return json({ ok: false, error: "not_found" }, 404);
  }

  let body = {};
  try { body = await req.json(); } catch {}

  const placa = String(body.placa || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7);
  const cpf = String(body.cpf || "").replace(/\D/g, "");

  if (placa.length !== 7) return json({ ok: false, mensagem: "Placa invalida." }, 400);
  if (cpf.length !== 11) return json({ ok: false, mensagem: "CPF invalido." }, 400);
  if (!body.cnh || !body.cnh.base64) return json({ ok: false, mensagem: "CNH nao enviada." }, 400);
  if (!body.crlv || !body.crlv.base64) return json({ ok: false, mensagem: "CRLV nao enviado." }, 400);

  let browser;
  const rel = { ok: false, passos: [] };

  try {
    browser = await puppeteer.launch(env.BROWSER);
    const page = await browser.newPage();
    await page.setViewport({ width: 1366, height: 900 });

    await fazerLogin(page, env);
    rel.passos.push("login ok");

    await page.goto(BASE + SIM, { waitUntil: "networkidle2", timeout: 45000 });
    await sleep(4000);
    rel.passos.push("lista aberta");

    await page.evaluate(() => {
      const sel = document.querySelector('[name="tabelaResultado_rppDD"]');
      if (sel) {
        sel.value = "25";
        sel.dispatchEvent(new Event("change", { bubbles: true }));
      }
    });
    await sleep(6000);

    rel.textoLista = await page.evaluate(() =>
      (document.body.innerText || "").replace(/\s+/g, " ").slice(0, 1500)
    );

    const filtrou = await page.evaluate((pl) => {
      const el = document.querySelector('[name="nomeCliente2"]');
      if (!el) return false;
      el.focus();
      el.value = pl;
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
      el.blur();
      return true;
    }, placa);

    rel.filtroPreenchido = filtrou;
    await sleep(1500);

    const pesquisou = await page.evaluate(() => {
      const b = Array.from(document.querySelectorAll("button, a"))
        .find((x) => /^\s*pesquisar\s*$/i.test((x.textContent || "").trim()));
      if (b) { b.click(); return true; }
      return false;
    });
    rel.pesquisou = pesquisou;
    await sleep(8000);

    rel.textoFiltrado = await page.evaluate(() =>
      (document.body.innerText || "").replace(/\s+/g, " ").slice(0, 800)
    );

    rel.totalBotoes = await page.evaluate(() =>
      document.querySelectorAll("a[id*='btnAdesaoOcr']").length
    );

    const abriu = await page.evaluate(() => {
      const el = document.getElementById("tabelaResultado:0:btnAdesaoOcr");
      if (!el) return false;
      el.click();
      return true;
    });

    if (!abriu) throw new Error("botao de adesao nao encontrado apos filtrar");
    await sleep(8000);
    rel.passos.push("adesao aberta");

    const preencheuCpf = await page.evaluate((v) => {
      const el = document.querySelector('[name="j_idt3167:cpfCnpjCliente"]');
      if (!el) return false;
      el.focus();
      el.value = v;
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
      el.blur();
      return true;
    }, cpf);
    rel.cpfPreenchido = preencheuCpf;

    await sleep(1500);

    const verificou = await page.evaluate(() => {
      const b = Array.from(document.querySelectorAll("button, a"))
        .find((x) => /^\s*verificar\s*$/i.test((x.textContent || "").trim()));
      if (b) { b.click(); return true; }
      return false;
    });
    rel.clicouVerificar = verificou;
    await sleep(8000);
    rel.passos.push("cpf verificado");

    rel.textoAposVerificar = await page.evaluate(() =>
      (document.body.innerText || "").replace(/\s+/g, " ").slice(0, 800)
    );

    await page.evaluate(() => {
      const b = Array.from(document.querySelectorAll("button, a"))
        .find((x) => /^\s*continuar\s*$/i.test((x.textContent || "").trim()));
      if (b) b.click();
    });
    await sleep(10000);
    rel.passos.push("tela de documentos");

    const injetou = await page.evaluate((dados) => {
      const resultado = [];

      function porArquivo(nomeInput, arquivo) {
        const input = document.querySelector('input[name="' + nomeInput + '"]');
        if (!input) return { input: nomeInput, ok: false, motivo: "nao encontrado" };
        try {
          const bin = atob(arquivo.base64);
          const bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
          const file = new File([bytes], arquivo.name || "documento", { type: arquivo.type || "application/octet-stream" });
          const dt = new DataTransfer();
          dt.items.add(file);
          input.files = dt.files;
          input.dispatchEvent(new Event("change", { bubbles: true }));
          return { input: nomeInput, ok: true, tamanho: input.files.length };
        } catch (e) {
          return { input: nomeInput, ok: false, motivo: e.message };
        }
      }

      resultado.push(porArquivo("fileUploadDocCnhRG_input", dados.cnh));
      resultado.push(porArquivo("fileUploadCrlvNf_input", dados.crlv));
      return resultado;
    }, { cnh: body.cnh, crlv: body.crlv });

    rel.upload = injetou;
    await sleep(6000);
    rel.passos.push("arquivos enviados");

    await page.evaluate(() => {
      const b = Array.from(document.querySelectorAll("button, a"))
        .find((x) => /^\s*continuar\s*$/i.test((x.textContent || "").trim()));
      if (b) b.click();
    });
    await sleep(12000);
    rel.passos.push("tela de dados");

    rel.texto = await page.evaluate(() =>
      (document.body.innerText || "").replace(/\s+/g, " ").slice(0, 2000)
    );

    rel.campos = await page.evaluate(() => {
      const out = [];
      document.querySelectorAll("input, select").forEach((el) => {
        if (!el.name || el.type === "hidden" || el.type === "file") return;
        out.push({
          name: el.name,
          type: el.type || el.tagName.toLowerCase(),
          valor: el.value ? String(el.value).slice(0, 40) : ""
        });
      });
      return out.slice(0, 50);
    });

    rel.erros = await page.evaluate(() => {
      const out = [];
      document.querySelectorAll(".ui-messages-error-summary, .ui-message-error-detail, .ui-messages-error-detail").forEach((e) => {
        const t = (e.textContent || "").trim();
        if (t) out.push(t);
      });
      return out;
    });

    rel.ok = true;

  } catch (e) {
    rel.erro = e.message;
  } finally {
    if (browser) await browser.close().catch(() => {});
  }

  return json(rel);
}

async function cotacao(req, env) {
  let body = {};
  try { body = await req.json(); } catch {}
  const placa = String(body.placa || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 7);
  const cidade = String(body.cidade || "").trim();
  const uf = String(body.uf || "").trim().toUpperCase().slice(0, 2);
  const veiculo = body.veiculo && (body.veiculo.id || body.veiculo.label)
    ? { id: String(body.veiculo.id || ""), label: String(body.veiculo.label || "") } : null;
  const manual = !!body.manual;
  if (placa.length !== 7) return json({ ok: false, mensagem: "Placa invalida." }, 400);
  if (cidade.length < 2) return json({ ok: false, mensagem: "Cidade invalida." }, 400);

  const leadId = crypto.randomUUID();
  const dadosLead = {
    nome: body.nome,
    telefone: body.whatsapp,
    email: body.email,
    cidade: cidade,
    estado: uf,
    leadId: leadId,
    valor: 0
  };
  await enviarMeta("Lead", dadosLead, env);
  await salvarHeaven({
    nome: body.nome,
    whatsapp: body.whatsapp,
    email: body.email,
    cidade: cidade + " - " + uf,
    placa: placa,
    modelo: body.modelo || "",
    mensagem: "Cotacao online. Placa " + placa + " em " + cidade + "/" + uf + "."
  }, env);

  if (manual) {
    return json({
      ok: true,
      leadId,
      planos: [],
      manual: true,
      mensagem: "Recebemos os dados do seu veiculo. Um especialista vai continuar sua cotacao no WhatsApp em alguns minutos."
    });
  }

  let planos = [];
  let resultados = [];
  let erro = null;
  try {
    const saida = await cotarTodos(env, placa, cidade, uf, veiculo);
    if (saida.selecao && saida.selecao.length) {
      return json({
        ok: true,
        leadId,
        precisaSelecao: true,
        modelos: saida.selecao,
        mensagem: "Encontramos mais de uma versao para essa placa. Qual e o seu veiculo?"
      });
    }
    resultados = saida.resultados;
    planos = resultados.filter((p) => p.valorMensal);
  } catch (e) {
    erro = e.message;
    console.error("cotacao_falhou", e.message);
  }

  if (!planos.length) {
    const semPlanos = resultados.length > 0 && resultados.every((r) => r.erro === "sem planos disponiveis");
    const mensagem = semPlanos
      ? "Não localizamos planos para este veículo. Ele pode estar fora dos critérios de aceitação (idade, modelo ou categoria). Fale com um especialista para avaliar o caso."
      : "Sistema de cotacao fora do ar, um especialista vai te chamar no WhatsApp em 5 minutos.";
    return json({
      ok: true,
      leadId,
      planos: [],
      erro,
      naoEncontrado: semPlanos,
      mensagem: mensagem
    });
  }

  await enviarMeta("CompleteRegistration", {
    ...dadosLead,
    valor: planos[0].valorMensal || 0
  }, env);

  const veiculoCotado = veiculo
    ? veiculo.label
    : ((resultados.find((r) => r.dbg && r.dbg.veiculoEscolhido) || {}).dbg || {}).veiculoEscolhido || "";
  return json({ ok: true, leadId, planos, veiculo: veiculoCotado });
}
