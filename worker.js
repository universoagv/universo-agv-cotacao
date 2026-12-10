async function fluxoCotacao(page, placa, cidade, consultor, planoValor) {
  const rel = {};

  rel.consultor = await autocomplete(page, "consultor_input", consultor);
  rel.municipio = await autocomplete(page, "municipioCirculacao_input", cidade);
  rel.placa = await preencherPorNome(page, "placa", placa);

  await sleep(1500);
  rel.continuar1 = await clicarBotao(page, "Continuar");
  await sleep(8000);

  rel.planoSelecionado = await selecionarPlano(page, planoValor);
  await sleep(6000);

  rel.textoCompleto = await page.evaluate(() => (document.body.innerText || "").replace(/\s+/g, " "));
  rel.tamanhoTexto = rel.textoCompleto.length;

  rel.valoresEncontrados = await page.evaluate(() => {
    const t = (document.body.innerText || "").replace(/\s+/g, " ");
    const out = [];
    const re = /R\$\s*[\d.]+,\d{2}/g;
    let m;
    while ((m = re.exec(t)) && out.length < 60) {
      out.push({
        valor: m[0],
        antes: t.slice(Math.max(0, m.index - 70), m.index).trim()
      });
    }
    return out;
  });

  rel.camposValor = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll("input, span, div, label, h1, h2, h3, h4, td").forEach((el) => {
      const t = (el.textContent || "").trim();
      if (t.length < 60 && /R\$\s*[\d.]+,\d{2}/.test(t)) {
        out.push({ tag: el.tagName, id: el.id || "", cls: (el.className || "").slice(0, 40), texto: t });
      }
    });
    return out.slice(0, 20);
  });

  return rel;
}

async function diag(env, u) {
  const placa = (u.searchParams.get("placa") || "TZH5I83").toUpperCase();
  const cidade = u.searchParams.get("cidade") || "SAO PAULO";
  const consultor = u.searchParams.get("consultor") || "PAULO";
  const plano = u.searchParams.get("plano") || "374";
  const rel = { placa, cidade, consultor, plano };
  let s;
  try {
    s = await abrirSessao(env);
    Object.assign(rel, await fluxoCotacao(s.page, placa, cidade, consultor, plano));
  } catch (e) {
    rel.erro = e.message;
  } finally {
    if (s) await s.browser.close().catch(() => {});
  }
  return json(rel);
}

