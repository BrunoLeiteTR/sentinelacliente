/* Biblioteca de trilhas e reprodutor passo a passo. */
(function () {
  const SC = window.SC;
  const esc = SC.esc;

  const ROTULO_QUADRO = { entenda: "Entenda", nota: "Nota", atencao: "Atenção", importante: "Importante" };
  const ICONE_QUADRO = { entenda: "info", nota: "info", atencao: "atencao", importante: "pendente" };

  function linkPdf(t, pagina) {
    if (!t.apostila || !t.apostila.arquivo) return "";
    return `<a class="btn btn--fantasma btn--p" href="${esc(t.apostila.arquivo)}${pagina ? "#page=" + pagina : ""}" target="_blank" rel="noopener">${SC.icone("pdf")}<span>${pagina ? "Apostila, pág. " + pagina : "Abrir apostila (PDF)"}</span></a>`;
  }

  function contextoEmpresa(codigo) {
    if (codigo === null) return null;
    return SC.estado.porCodigo.get(codigo) || null;
  }

  function sufixo(codigo, compacto) {
    const q = new URLSearchParams();
    if (codigo !== null) q.set("empresa", codigo);
    if (compacto) q.set("compacto", "1");
    const s = q.toString();
    return s ? "?" + s : "";
  }

  SC.telas.trilhas = { titulo: "Implantação guiada", render: () => SC.telas.guias.render() };

  function capa(t, codigo, compacto) {
    const E = SC.estado;
    const d = contextoEmpresa(codigo);
    const pr = E.progressoTrilha(t.id, codigo);
    const proximo = t.passos.find((p) => !E.passoFeito(t.id, p.id, codigo)) || t.passos[0];
    return `
      ${d ? `<nav class="migalha"><a href="#/empresa/${d.empresa.codigo}">${SC.icone("voltar")}${esc(SC.ui.nome(d.empresa))}</a></nav>` : `<nav class="migalha"><a href="#/guias">${SC.icone("voltar")}Implantação guiada</a></nav>`}
      <section class="cartao capa trilha-card--${t.modulo}">
        <span class="sobretitulo">${esc(SC.regras.ROTULO_MODULO[t.modulo] || "")} · ${esc(t.subtitulo || "")}</span>
        <h1>${esc(t.titulo)}</h1>
        <p class="capa__resumo">${esc(t.resumo)}</p>
        ${d ? `<p class="faixa faixa--neutra">${SC.icone("empresas")}<span>Acompanhando para <strong>${esc(SC.ui.nome(d.empresa))}</strong>. Os passos concluídos ficam registrados nesta empresa.</span></p>` : ""}
        <div class="capa__meta">
          <div><strong>${t.passos.length}</strong><span>passos</span></div>
          <div><strong>${pr.feitos}</strong><span>concluídos</span></div>
          ${t.apostila ? `<div><strong>${esc(t.apostila.versao || "")}</strong><span>versão da apostila</span></div>` : ""}
        </div>
        ${t.antesDeComecar ? `<div class="antes"><h3>${SC.icone("plano")} Tenha em mãos</h3><ul>${t.antesDeComecar.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
        <div class="linha-botoes">
          <a class="btn btn--primario btn--g" href="#/trilha/${t.id}/${proximo.id}${sufixo(codigo, compacto)}">${SC.icone("play")}<span>${pr.feitos ? "Continuar do passo " + (t.passos.indexOf(proximo) + 1) : "Começar"}</span></a>
          ${compacto ? "" : `<button class="btn btn--secundario" data-acao="lado-a-lado" data-url="#/trilha/${t.id}/${proximo.id}${sufixo(codigo, true)}">${SC.icone("tela")}<span>Abrir ao lado do Domínio</span></button>`}
          ${linkPdf(t)}
        </div>
      </section>
      <section class="cartao">
        <h3 class="cartao__titulo">Passos</h3>
        <ol class="indice-passos">${t.passos.map((p, i) => `<li class="${E.passoFeito(t.id, p.id, codigo) ? "feito" : ""}"><a href="#/trilha/${t.id}/${p.id}${sufixo(codigo, compacto)}"><span class="indice-passos__n">${E.passoFeito(t.id, p.id, codigo) ? SC.icone("ok") : i + 1}</span><div><strong>${esc(p.titulo)}</strong><span>${esc(p.objetivo)}</span></div></a></li>`).join("")}</ol>
      </section>`;
  }

  function passo(t, p, codigo, compacto) {
    const E = SC.estado;
    const i = t.passos.indexOf(p);
    const ant = t.passos[i - 1];
    const prox = t.passos[i + 1];
    const d = contextoEmpresa(codigo);
    const imgs = SC.conteudo.imagens(t.id, p.id);
    const feito = E.passoFeito(t.id, p.id, codigo);
    const pr = E.progressoTrilha(t.id, codigo);
    const suf = sufixo(codigo, compacto);
    const pagina = p.paginas && p.paginas[0];
    return `
      <div class="player ${compacto ? "player--compacto" : ""}">
        <aside class="player__trilho" data-tour="trilha-passos">
          <a class="player__voltar" href="${d ? "#/empresa/" + d.empresa.codigo : "#/trilha/" + t.id + suf}">${SC.icone("voltar")}<span>${esc(d ? SC.ui.nome(d.empresa) : t.titulo)}</span></a>
          <div class="player__progresso"><span>${pr.feitos} de ${pr.total} concluídos</span>${SC.graficos.barra(pr.total ? pr.feitos / pr.total : 0, "barra--fina")}</div>
          <ol>${t.passos.map((x, k) => `<li class="${x === p ? "atual" : ""} ${E.passoFeito(t.id, x.id, codigo) ? "feito" : ""}"><a href="#/trilha/${t.id}/${x.id}${suf}"><span class="n">${E.passoFeito(t.id, x.id, codigo) ? SC.icone("ok") : k + 1}</span><span>${esc(x.titulo)}</span></a></li>`).join("")}</ol>
        </aside>

        <article class="player__conteudo">
          <header class="passo__cab">
            <span class="sobretitulo">${esc(t.titulo)} · Passo ${i + 1} de ${t.passos.length}</span>
            <h1>${esc(p.titulo)}</h1>
            ${p.caminho && p.caminho.length ? `<div class="caminho" data-tour="trilha-caminho">${SC.icone("caminho")}${p.caminho.map((c) => `<span>${esc(c)}</span>`).join(`<i>${SC.icone("seta")}</i>`)}</div>` : ""}
            <p class="passo__objetivo">${esc(p.objetivo)}</p>
            <div class="linha-botoes">${linkPdf(t, pagina)}${compacto ? "" : `<button class="btn btn--fantasma btn--p" data-acao="lado-a-lado" data-url="#/trilha/${t.id}/${p.id}${sufixo(codigo, true)}">${SC.icone("tela")}<span>Abrir ao lado do Domínio</span></button>`}</div>
          </header>

          ${i === 0 && t.antesDeComecar ? `<div class="antes"><h3>${SC.icone("plano")} Tenha em mãos</h3><ul>${t.antesDeComecar.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}

          <section class="passo__sec">
            <h2>Como fazer</h2>
            <ol class="instrucoes">${p.instrucoes.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
          </section>

          ${(p.quadros || []).map((q) => `<div class="quadro quadro--${esc(q.tipo)}">${SC.icone(ICONE_QUADRO[q.tipo] || "info")}<div><strong>${esc(ROTULO_QUADRO[q.tipo] || "Nota")}</strong><p>${esc(q.texto)}</p></div></div>`).join("")}

          ${p.tabela ? `<div class="tabela-rolagem"><table class="tabela tabela--conteudo"><thead><tr>${p.tabela.colunas.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${p.tabela.linhas.map((l) => `<tr>${l.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : ""}

          ${imgs.length ? `<section class="passo__sec" data-tour="trilha-telas"><h2>Telas da apostila</h2><div class="telas">${imgs.map((im, k) => `<button class="captura" data-ampliar="${k}" aria-label="Ampliar tela ${k + 1}"><img src="${esc(im.src)}" width="${im.w}" height="${im.h}" loading="lazy" alt="Tela ${k + 1} do passo ${esc(p.titulo)}"/></button>`).join("")}</div></section>` : ""}

          ${p.dicasCampo && p.dicasCampo.length ? `<section class="passo__sec dicas" data-tour="trilha-dicas">
            <h2>${SC.icone("dica")} Dicas de quem já implantou</h2>
            <ul>${p.dicasCampo.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
            ${p.evidencia ? `<p class="evidencia">Com base em ${SC.num(p.evidencia.treinamentos)} treinamentos de implantação sobre ${esc(p.evidencia.topico.toLowerCase())}.</p>` : ""}
          </section>` : ""}

          ${p.erros && p.erros.length ? `<section class="passo__sec"><h2>${SC.icone("erro")} Erros comuns</h2><div class="acordeao">${p.erros.map((x) => `<details><summary>${esc(x.sintoma)}</summary><p>${esc(x.solucao)}</p></details>`).join("")}</div></section>` : ""}

          ${p.perguntas && p.perguntas.length ? `<section class="passo__sec"><h2>${SC.icone("pergunta")} Perguntas frequentes</h2><div class="acordeao">${p.perguntas.map((x) => `<details><summary>${esc(x.p)}</summary><p>${esc(x.r)}</p></details>`).join("")}</div></section>` : ""}

          ${p.links && p.links.length ? `<section class="passo__sec"><h2>${SC.icone("link")} Saiba mais</h2><ul class="links">${p.links.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.titulo)}</a></li>`).join("")}</ul></section>` : ""}

          <footer class="passo__nav" data-tour="trilha-nav">
            ${ant ? `<a class="btn btn--fantasma" href="#/trilha/${t.id}/${ant.id}${suf}" data-tecla="ant">${SC.icone("voltar")}<span>Anterior</span></a>` : `<span></span>`}
            <label class="check check--destaque"><input type="checkbox" id="passo-feito" ${feito ? "checked" : ""}/><span>Concluí este passo</span></label>
            ${prox ? `<a class="btn btn--primario" href="#/trilha/${t.id}/${prox.id}${suf}" data-tecla="prox" data-concluir>` + `<span>Próximo</span>${SC.icone("seta")}</a>` : `<a class="btn btn--primario" href="${d ? "#/empresa/" + d.empresa.codigo : "#/trilha/" + t.id + suf}" data-concluir>${SC.icone("ok")}<span>Concluir trilha</span></a>`}
          </footer>
        </article>
      </div>`;
  }

  SC.telas.trilha = {
    titulo: "Trilha",
    render(params, query) {
      const t = SC.conteudo.trilha(params[0]);
      if (!t) return SC.ui.vazio("Trilha não encontrada", "Ela pode ter sido renomeada.", `<a class="btn btn--primario" href="#/guias">Ver guias</a>`);
      const codigo = query.get("empresa") ? Number(query.get("empresa")) : null;
      const compacto = query.get("compacto") === "1";
      this.tour = params[1] ? "trilha" : null;
      if (!params[1]) return capa(t, codigo, compacto);
      const p = SC.conteudo.passo(t.id, params[1]);
      if (!p) return capa(t, codigo, compacto);
      return passo(t, p, codigo, compacto);
    },
    depois(el, params, query) {
      const t = SC.conteudo.trilha(params[0]);
      if (!t || !params[1]) return;
      const p = SC.conteudo.passo(t.id, params[1]);
      if (!p) return;
      const codigo = query.get("empresa") ? Number(query.get("empresa")) : null;
      const E = SC.estado;
      const caixa = el.querySelector("#passo-feito");
      caixa.addEventListener("change", () => {
        E.marcarPasso(t.id, p.id, codigo, caixa.checked);
        const li = el.querySelector(".player__trilho li.atual");
        li.classList.toggle("feito", caixa.checked);
        const pr = E.progressoTrilha(t.id, codigo);
        el.querySelector(".player__progresso").innerHTML = `<span>${pr.feitos} de ${pr.total} concluídos</span>${SC.graficos.barra(pr.feitos / pr.total, "barra--fina")}`;
        li.querySelector(".n").innerHTML = caixa.checked ? SC.icone("ok") : t.passos.indexOf(p) + 1;
      });
      el.querySelectorAll("[data-concluir]").forEach((a) =>
        a.addEventListener("click", () => {
          if (!caixa.checked) E.marcarPasso(t.id, p.id, codigo, true);
        })
      );
      const imgs = SC.conteudo.imagens(t.id, p.id);
      el.querySelectorAll("[data-ampliar]").forEach((b) => b.addEventListener("click", () => SC.ui.ampliar(imgs, Number(b.dataset.ampliar))));
      const trilho = el.querySelector(".player__trilho");
      const atual = el.querySelector(".player__trilho li.atual");
      if (trilho && atual) trilho.scrollTop += atual.getBoundingClientRect().top - trilho.getBoundingClientRect().top - trilho.clientHeight / 2;
      SC.app.aoSair(
        (() => {
          const teclas = (ev) => {
            if (ev.target.closest("input, select, textarea") || ev.ctrlKey || ev.metaKey || ev.altKey || document.querySelector(".tour__balao, #modal.aberto")) return;
            if (ev.key === "ArrowRight") el.querySelector('[data-tecla="prox"]')?.click();
            if (ev.key === "ArrowLeft") el.querySelector('[data-tecla="ant"]')?.click();
          };
          document.addEventListener("keydown", teclas);
          return () => document.removeEventListener("keydown", teclas);
        })()
      );
    }
  };
})();
