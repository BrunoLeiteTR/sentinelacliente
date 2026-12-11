/* Estado da aplicação, persistência local e indicadores. */
(function () {
  const SC = (window.SC = window.SC || {});
  const A = SC.armazenar;

  const estado = {
    dados: null,
    diagnosticos: [],
    porCodigo: new Map(),
    ajustes: {},
    passos: {},

    chave(sufixo) {
      const escr = this.dados ? (this.dados.demo ? "demo" : SC.slug(this.dados.escritorio || this.dados.arquivo.nome)) : "padrao";
      return sufixo + ":" + escr;
    },

    iniciar() {
      const salvo = A.ler("dados", null);
      if (salvo && salvo.empresas && salvo.formato === 2) this.definirDados(salvo, { persistir: false, registrar: false });
      else if (salvo) A.remover("dados");
    },

    definirDados(dados, opcoes = {}) {
      dados.formato = 2;
      this.dados = dados;
      this.ajustes = A.ler(this.chave("ajustes2"), {});
      this.passos = A.ler(this.chave("passos"), {});
      this.recalcular();
      if (opcoes.persistir !== false && !dados.demo) A.gravar("dados", dados);
      if (opcoes.registrar !== false) this.registrarHistorico();
    },

    recalcular() {
      if (!this.dados) return;
      const presentes = new Set(this.dados.colunas);
      this.diagnosticos = this.dados.empresas.map((e) => SC.regras.diagnosticar(e, { presentes, ajustes: this.ajustes[e.codigo] || {} }));
      this.porCodigo = new Map(this.diagnosticos.map((d) => [d.empresa.codigo, d]));
      this._indicadores = null;
    },

    ajusteDe(codigo) {
      return this.ajustes[codigo] || {};
    },

    salvarAjuste(codigos, alterar) {
      [].concat(codigos).forEach((codigo) => {
        const atual = Object.assign({ feitos: {}, usa: {} }, this.ajustes[codigo] || {});
        alterar(atual);
        Object.keys(atual).forEach((k) => (atual[k] === null || atual[k] === "") && delete atual[k]);
        this.ajustes[codigo] = atual;
      });
      A.gravar(this.chave("ajustes2"), this.ajustes);
      this.recalcular();
    },

    marcarFeito(codigo, chave, feito) {
      this.salvarAjuste(codigo, (a) => {
        if (feito) a.feitos[chave] = new Date().toISOString();
        else delete a.feitos[chave];
      });
    },

    passoFeito(trilha, passo, codigo) {
      return !!this.passos[(codigo || "*") + "|" + trilha + "|" + passo];
    },

    marcarPasso(trilha, passo, codigo, feito) {
      const k = (codigo || "*") + "|" + trilha + "|" + passo;
      if (feito) this.passos[k] = new Date().toISOString();
      else delete this.passos[k];
      A.gravar(this.chave("passos"), this.passos);
    },

    progressoTrilha(trilha, codigo) {
      const t = SC.conteudo.trilha(trilha);
      if (!t) return { feitos: 0, total: 0 };
      return { feitos: t.passos.filter((p) => this.passoFeito(trilha, p.id, codigo)).length, total: t.passos.length };
    },

    historico() {
      return this.dados ? A.ler(this.chave("historico2"), []) : [];
    },

    registrarHistorico() {
      if (!this.dados || this.dados.demo) return;
      const ind = this.indicadores();
      const lista = this.historico().filter((h) => h.hash !== this.dados.arquivo.hash);
      lista.push({ hash: this.dados.arquivo.hash, quando: this.dados.arquivo.carregadoEm, arquivo: this.dados.arquivo.nome, total: ind.total, media: ind.media, implantadas: ind.implantadas });
      lista.sort((a, b) => new Date(a.quando) - new Date(b.quando));
      A.gravar(this.chave("historico2"), lista.slice(-24));
    },

    limparDados() {
      A.remover("dados");
      this.dados = null;
      this.diagnosticos = [];
      this.porCodigo = new Map();
    },

    indicadores() {
      if (this._indicadores) return this._indicadores;
      const D = this.diagnosticos;
      const comScore = D.filter((d) => d.score !== null);
      const ind = {
        total: D.length,
        media: comScore.length ? comScore.reduce((s, d) => s + d.score, 0) / comScore.length : null,
        implantadas: D.filter((d) => d.situacao === "implantada").length,
        andamento: D.filter((d) => d.situacao === "andamento").length,
        naoIniciadas: D.filter((d) => d.situacao === "naoiniciada").length,
        alertas: { regime: D.filter((d) => d.alertas.some((a) => a.id === "regime")).length },
        modulos: {}
      };
      SC.regras.MODULOS.forEach((m) => {
        const js = D.map((d) => d.porModulo[m.id]).filter((j) => j && j.status !== "na");
        const passos = {};
        js.forEach((j) =>
          j.passos.forEach((x) => {
            const g = (passos[j.guia + "|" + x.id] = passos[j.guia + "|" + x.id] || { id: x.id, titulo: x.titulo, guia: j.guia, ok: 0, faltam: 0, ordem: j.passos.indexOf(x) });
            if (x.status === "ok") g.ok++;
            else if (x.status !== "na") g.faltam++;
          })
        );
        const lista = Object.values(passos).sort((a, b) => b.faltam - a.faltam);
        ind.modulos[m.id] = {
          aplicaveis: js.length,
          concluidas: js.filter((j) => j.status === "concluido").length,
          andamento: js.filter((j) => j.status === "andamento").length,
          naoIniciadas: js.filter((j) => j.status === "naoiniciado").length,
          pct: js.length ? js.reduce((s, j) => s + j.pct, 0) / js.length : null,
          passos: lista,
          gargalo: lista.find((x) => x.faltam > 0) || null
        };
      });
      this._indicadores = ind;
      return ind;
    },

    /* Pendências agrupadas por passo, na ordem das jornadas. */
    pendenciasPorPasso() {
      const grupos = new Map();
      this.diagnosticos.forEach((d) =>
        d.pendencias.forEach((x) => {
          const k = x.guia + "|" + x.id;
          if (!grupos.has(k)) grupos.set(k, { chave: k, guia: x.guia, modulo: x.modulo, id: x.id, titulo: x.titulo, indice: x.indice, itens: [] });
          grupos.get(k).itens.push({ d, x });
        })
      );
      const ordemMod = { fiscal: 0, folha: 1, contabil: 2 };
      return Array.from(grupos.values()).sort((a, b) => ordemMod[a.modulo] - ordemMod[b.modulo] || a.guia.localeCompare(b.guia) || a.indice - b.indice);
    }
  };

  SC.estado = estado;
})();
