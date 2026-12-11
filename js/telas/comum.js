/* Componentes de interface compartilhados pelas telas. */
(function () {
  const SC = (window.SC = window.SC || {});
  const esc = SC.esc;
  const R = () => SC.regras;

  const ui = {
    status(status, compacto) {
      const s = R().STATUS[status] || R().STATUS.na;
      return `<span class="status status--${status}" title="${esc(s.rotulo)}">${SC.icone(s.icone)}${compacto ? "" : `<span>${esc(s.rotulo)}</span>`}</span>`;
    },

    /* Bolinhas de progresso de uma jornada (uma por passo). */
    pontos(j) {
      if (!j || j.status === "na") return `<span class="pontos pontos--na" title="${esc(j ? j.naMotivo : "")}">Não usa</span>`;
      return `<span class="pontos" title="${esc(j.titulo)}: ${j.ok} de ${j.total}">${j.passos
        .filter((x) => x.status !== "na")
        .map((x) => `<i class="ponto ponto--${x.status}" title="${esc(x.titulo)}: ${esc(R().STATUS[x.status].rotulo)}"></i>`)
        .join("")}<b>${j.ok}/${j.total}</b></span>`;
    },

    regime(perfil) {
      const r = perfil.regime;
      if (!r) return `<span class="chip chip--alerta">Regime não identificado</span>`;
      const prov = perfil.origemRegime === "inferido";
      return `<span class="chip ${prov ? "chip--provavel" : ""}" title="${prov ? "Deduzido pelo porte. Ajuste se precisar." : perfil.origemRegime === "ajuste" ? "Informado por você" : "Conforme o arquivo"}">${esc(R().ROTULO_REGIME[r] || r)}${prov ? " <em>provável</em>" : ""}</span>`;
    },

    nome(e) {
      return e.nome || "Empresa " + e.codigo;
    },

    /* Linha de identificação: código, filial e CNPJ/CPF. */
    ident(d, comDoc) {
      const partes = ["Cód. " + d.empresa.codigo];
      if (d.doc && d.doc.filial) partes.push("Filial " + d.doc.filial);
      if (comDoc && d.doc && d.doc.texto) partes.push(d.doc.texto);
      return partes.map(esc).join(" · ");
    },

    hrefGuia(guia, passo, codigo) {
      return `#/guia/${encodeURIComponent(guia)}${passo !== undefined && passo !== null ? "/" + encodeURIComponent(passo) : ""}${codigo !== undefined && codigo !== null ? "?empresa=" + encodeURIComponent(codigo) : ""}`;
    },

    vazio(titulo, texto, acao) {
      return `<div class="vazio">${SC.icone("info", "vazio__ic")}<h3>${esc(titulo)}</h3><p>${esc(texto)}</p>${acao || ""}</div>`;
    },

    cabecalho(titulo, subtitulo, acoes) {
      return `<div class="cab"><div><h1 class="cab__titulo">${esc(titulo)}</h1>${subtitulo ? `<p class="cab__sub">${subtitulo}</p>` : ""}</div>${acoes ? `<div class="cab__acoes">${acoes}</div>` : ""}</div>`;
    },

    semDados() {
      return ui.vazio("Nenhum arquivo carregado", "Carregue o Relatório de Implementação exportado do Domínio ou veja a demonstração.", `<div class="linha-botoes"><a class="btn btn--primario" href="#/inicio">${SC.icone("upload")}<span>Carregar arquivo</span></a><button class="btn btn--secundario" data-acao="demo">Ver demonstração</button></div>`);
    },

    modal(html, classe = "") {
      const area = document.getElementById("modal");
      area.innerHTML = `<div class="modal__fundo" data-fechar-modal></div><div class="modal ${classe}" role="dialog" aria-modal="true">${html}</div>`;
      area.classList.add("aberto");
      const fechar = () => {
        area.classList.remove("aberto");
        area.innerHTML = "";
        document.removeEventListener("keydown", tecla);
      };
      const tecla = (ev) => ev.key === "Escape" && fechar();
      document.addEventListener("keydown", tecla);
      area.querySelectorAll("[data-fechar-modal]").forEach((b) => b.addEventListener("click", fechar));
      return { area, fechar };
    },

    ampliar(lista, indice) {
      let i = indice;
      const m = ui.modal(`<div class="lightbox"><button class="lightbox__x" data-fechar-modal aria-label="Fechar">${SC.icone("fechar")}</button>
        <button class="lightbox__nav lightbox__nav--ant" aria-label="Anterior">${SC.icone("voltar")}</button>
        <figure><img alt="Tela da apostila"/><figcaption></figcaption></figure>
        <button class="lightbox__nav lightbox__nav--prox" aria-label="Próxima">${SC.icone("seta")}</button></div>`, "modal--lightbox");
      const img = m.area.querySelector("img");
      const cap = m.area.querySelector("figcaption");
      const mostrar = () => {
        img.src = lista[i].src;
        cap.textContent = `Tela ${i + 1} de ${lista.length}`;
        m.area.querySelector(".lightbox__nav--ant").hidden = i === 0;
        m.area.querySelector(".lightbox__nav--prox").hidden = i === lista.length - 1;
      };
      m.area.querySelector(".lightbox__nav--ant").onclick = () => i > 0 && (i--, mostrar());
      m.area.querySelector(".lightbox__nav--prox").onclick = () => i < lista.length - 1 && (i++, mostrar());
      const teclas = (ev) => {
        if (!document.getElementById("modal").classList.contains("aberto")) return document.removeEventListener("keydown", teclas);
        if (ev.key === "ArrowRight") m.area.querySelector(".lightbox__nav--prox").click();
        if (ev.key === "ArrowLeft") m.area.querySelector(".lightbox__nav--ant").click();
        ev.stopPropagation();
      };
      document.addEventListener("keydown", teclas);
      mostrar();
    },

    /* Janela de ajustes da empresa: regime, atividade, folha e módulos usados. */
    ajustes(codigo, aoSalvar) {
      const E = SC.estado;
      const d = E.porCodigo.get(codigo);
      if (!d) return;
      const aj = E.ajusteDe(codigo);
      const p = d.perfil;
      const Rg = R();
      const opc = (lista, rotulos, atual, vazio) => `<option value="">${esc(vazio)}</option>` + lista.map((k) => `<option value="${k}" ${atual === k ? "selected" : ""}>${esc(rotulos[k])}</option>`).join("");
      const usa = aj.usa || {};
      const m = ui.modal(`<div class="modal__corpo">
        <h2 class="modal__titulo">Ajustar informações</h2>
        <p class="mudo">Use quando o arquivo não trouxer a informação ou ela estiver diferente. Fica salvo neste navegador.</p>
        <div class="form-grade">
          <label class="campo"><span>Regime tributário</span><select data-aj="regime">${opc(["simples", "presumido", "real", "mei", "imune"], Rg.ROTULO_REGIME, aj.regime, p.origemRegime && p.origemRegime !== "ajuste" ? "Conforme o arquivo (" + (Rg.ROTULO_REGIME[p.regime] || "não identificado") + ")" : "Conforme o arquivo")}</select></label>
          <label class="campo"><span>Atividade (Simples)</span><select data-aj="atividade">${opc(Object.keys(Rg.ROTULO_ATIVIDADE), Rg.ROTULO_ATIVIDADE, aj.atividade, "Identificar pelas notas")}</select></label>
          <label class="campo"><span>Pagamento da folha</span><select data-aj="regimeFolha">${opc(["caixa", "competencia"], Rg.ROTULO_REGIME_FOLHA, aj.regimeFolha, "Conforme o arquivo")}</select></label>
        </div>
        <fieldset class="campo campo--modulos"><legend>Módulos usados nesta empresa</legend>
          ${Rg.MODULOS.map((mm) => `<label class="campo"><span>${esc(mm.titulo)}</span><select data-usa="${mm.id}"><option value="">Automático</option><option value="sim" ${usa[mm.id] === true ? "selected" : ""}>Usa</option><option value="nao" ${usa[mm.id] === false ? "selected" : ""}>Não usa</option></select></label>`).join("")}
        </fieldset>
        <div class="linha-botoes linha-botoes--fim"><button class="btn btn--fantasma" data-fechar-modal>Cancelar</button><button class="btn btn--primario" id="aj-salvar">Salvar</button></div>
      </div>`);
      m.area.querySelector("#aj-salvar").onclick = () => {
        E.salvarAjuste(codigo, (a) => {
          m.area.querySelectorAll("[data-aj]").forEach((s) => (a[s.dataset.aj] = s.value || null));
          a.usa = {};
          m.area.querySelectorAll("[data-usa]").forEach((s) => s.value && (a.usa[s.dataset.usa] = s.value === "sim"));
        });
        m.fechar();
        SC.avisar("Informações da empresa atualizadas.", "ok");
        if (aoSalvar) aoSalvar();
      };
    }
  };

  SC.ui = ui;
  SC.telas = SC.telas || {};
})();
