/* Acesso às guias, às trilhas das apostilas e busca "Como faço?". */
(function () {
  const SC = (window.SC = window.SC || {});
  let indice = null;

  const conteudo = {
    guias: () => window.SC_GUIAS || [],
    guia: (id) => (window.SC_GUIAS || []).find((g) => g.id === id) || null,
    trilhas: () => window.SC_TRILHAS || [],
    trilha: (id) => (window.SC_TRILHAS || []).find((t) => t.id === id) || null,
    passo(trilhaId, passoId) {
      const t = this.trilha(trilhaId);
      return t ? t.passos.find((p) => p.id === passoId) || null : null;
    },
    imagens: (trilhaId, passoId) => ((window.SC_IMAGENS || {})[trilhaId] || {})[passoId] || [],

    /* Troca $fiscal e $esocial pela trilha certa para a empresa (ou a escolha do usuário). */
    resolverTrilha(id, contexto) {
      const c = contexto || {};
      if (id === "$fiscal") return SC.regras.TRILHA_SIMPLES[c.atividade || "comercio"];
      if (id === "$esocial") return c.regimeFolha === "competencia" ? "esocial-competencia" : "esocial-caixa";
      return id;
    },

    detalhes(gp, contexto) {
      return (gp.base || [])
        .map((b) => {
          const tid = this.resolverTrilha(b.trilha, contexto);
          const t = this.trilha(tid);
          const p = this.passo(tid, b.passo);
          return t && p ? { trilha: t, passo: p, imagens: this.imagens(tid, b.passo) } : null;
        })
        .filter(Boolean);
    },

    montarIndice() {
      indice = [];
      const campo = (texto, peso) => ({ texto: texto || "", norm: SC.textoBusca(texto || ""), peso });
      this.guias().forEach((g) =>
        g.passos.forEach((p, i) => {
          const campos = [
            campo(p.titulo, 8),
            campo(p.resumo, 3),
            campo((p.caminho || []).join(" > "), 3),
            campo((p.fazer || []).join(" ") + " " + (p.atencao || "") + " " + Object.values(p.porAtividade || {}).join(" "), 2),
            campo(g.titulo, 2)
          ];
          indice.push({ tipo: "guia", g, p, i, campos, bonus: 1.5 });
        })
      );
      this.trilhas().forEach((t) =>
        t.passos.forEach((p, i) => {
          const campos = [
            campo(p.titulo, 6),
            campo((p.caminho || []).join(" > "), 3),
            campo(p.objetivo, 2),
            campo((p.instrucoes || []).join(" "), 1),
            campo((p.dicasCampo || []).join(" "), 1),
            campo((p.erros || []).map((e) => e.sintoma).join(" "), 4),
            campo((p.erros || []).map((e) => e.solucao).join(" "), 1),
            campo((p.perguntas || []).map((q) => q.p).join(" "), 3),
            campo((p.quadros || []).map((q) => q.texto).join(" "), 1),
            campo(t.titulo + " " + (t.subtitulo || ""), 1)
          ];
          indice.push({ tipo: "trilha", t, p, i, campos, bonus: 1 });
        })
      );
    },

    buscar(consulta, limite = 12) {
      if (!indice) this.montarIndice();
      const termos = SC.textoBusca(consulta)
        .split(/[^a-z0-9-]+/)
        .filter((x) => x.length > 1);
      if (!termos.length) return [];
      const res = [];
      indice.forEach((item) => {
        let pontos = 0;
        for (const termo of termos) {
          let achou = 0;
          item.campos.forEach((c) => {
            if (c.norm.includes(termo)) achou += c.peso;
          });
          if (!achou) return;
          pontos += achou;
        }
        const c = item.campos.find((x) => x.peso < 6 && x.norm.includes(termos[0])) || item.campos[1];
        let trecho = c.texto;
        const pos = c.norm.indexOf(termos[0]);
        if (trecho.length > 150) trecho = (pos > 50 ? "…" : "") + trecho.slice(Math.max(0, pos - 50), Math.max(0, pos - 50) + 150) + "…";
        res.push(Object.assign({ pontos: pontos * item.bonus, trecho }, item));
      });
      return res.sort((a, b) => b.pontos - a.pontos).slice(0, limite);
    }
  };

  SC.conteudo = conteudo;
})();
