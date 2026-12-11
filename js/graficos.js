/* Gráficos em SVG, sem dependências. */
(function () {
  const SC = (window.SC = window.SC || {});
  const esc = (v) => SC.esc(v);

  const graficos = {
    anel(pct, opcoes = {}) {
      const t = opcoes.tamanho || 96;
      const e = opcoes.espessura || 9;
      const r = (t - e) / 2;
      const circ = 2 * Math.PI * r;
      const v = pct === null || pct === undefined ? 0 : Math.max(0, Math.min(1, pct));
      const cor = opcoes.cor || (v >= 1 ? "var(--ok)" : "var(--laranja)");
      const texto = pct === null || pct === undefined ? "–" : Math.round(v * 100) + "%";
      return `<svg class="anel" width="${t}" height="${t}" viewBox="0 0 ${t} ${t}" role="img" aria-label="${esc(opcoes.rotulo || "Progresso")}: ${texto}">
        <circle cx="${t / 2}" cy="${t / 2}" r="${r}" fill="none" stroke="var(--trilho)" stroke-width="${e}"/>
        <circle cx="${t / 2}" cy="${t / 2}" r="${r}" fill="none" stroke="${cor}" stroke-width="${e}" stroke-linecap="butt"
          stroke-dasharray="${(circ * v).toFixed(2)} ${circ.toFixed(2)}" transform="rotate(-90 ${t / 2} ${t / 2})"/>
        <text x="50%" y="50%" text-anchor="middle" dominant-baseline="central" class="anel__texto" style="font-size:${Math.round(t / 4.2)}px">${texto}</text>
      </svg>`;
    },

    barra(pct, classe = "") {
      const v = pct === null || pct === undefined ? null : Math.max(0, Math.min(1, pct));
      if (v === null) return `<div class="barra barra--vazia ${classe}" title="Sem etapas aplicáveis"><span style="width:0"></span></div>`;
      return `<div class="barra ${v >= 1 ? "barra--completa" : ""} ${classe}" role="progressbar" aria-valuenow="${Math.round(v * 100)}" aria-valuemin="0" aria-valuemax="100"><span style="width:${(v * 100).toFixed(1)}%"></span></div>`;
    },

    funil(etapas, rota) {
      const base = etapas[0] ? etapas[0].valor : 0;
      return `<div class="funil">${etapas
        .map((x, i) => {
          const pct = base ? x.valor / base : 0;
          const atributos = x.etapa && rota ? `data-ir="${esc(rota(x))}" tabindex="0" role="link"` : "";
          return `<div class="funil__linha ${atributos ? "clicavel" : ""}" ${atributos}>
            <div class="funil__rotulo">${esc(x.rotulo)}</div>
            <div class="funil__trilho"><span class="funil__barra funil__barra--${i}" style="width:${(pct * 100).toFixed(1)}%"></span></div>
            <div class="funil__valor"><strong>${SC.num(x.valor)}</strong>${i ? `<small>${SC.pct(pct)}</small>` : ""}</div>
          </div>`;
        })
        .join("")}</div>`;
    },

    barrasHorizontais(itens, maximo) {
      const max = maximo || Math.max(1, ...itens.map((x) => x.valor));
      return `<div class="hbarras">${itens
        .map(
          (x) => `<div class="hbarras__linha ${x.ir ? "clicavel" : ""}" ${x.ir ? `data-ir="${esc(x.ir)}" tabindex="0" role="link"` : ""}>
            <div class="hbarras__rotulo">${x.marcador || ""}<span>${esc(x.rotulo)}</span></div>
            <div class="hbarras__trilho"><span style="width:${((x.valor / max) * 100).toFixed(1)}%" class="${x.classe || ""}"></span></div>
            <div class="hbarras__valor">${SC.num(x.valor)}</div>
          </div>`
        )
        .join("")}</div>`;
    },

    rosca(segmentos, opcoes = {}) {
      const t = opcoes.tamanho || 132;
      const e = opcoes.espessura || 20;
      const r = (t - e) / 2;
      const circ = 2 * Math.PI * r;
      const total = segmentos.reduce((s, x) => s + x.valor, 0) || 1;
      let acumulado = 0;
      const arcos = segmentos
        .filter((x) => x.valor > 0)
        .map((x) => {
          const comp = (x.valor / total) * circ;
          const arco = `<circle cx="${t / 2}" cy="${t / 2}" r="${r}" fill="none" stroke="${x.cor}" stroke-width="${e}"
            stroke-dasharray="${Math.max(0, comp - 1.5).toFixed(2)} ${circ.toFixed(2)}" stroke-dashoffset="${(-acumulado).toFixed(2)}" transform="rotate(-90 ${t / 2} ${t / 2})"><title>${esc(x.rotulo)}: ${x.valor}</title></circle>`;
          acumulado += comp;
          return arco;
        })
        .join("");
      const legenda = segmentos
        .map((x) => `<li><i style="background:${x.cor}"></i><span>${esc(x.rotulo)}</span><strong>${SC.num(x.valor)}</strong></li>`)
        .join("");
      return `<div class="rosca"><svg width="${t}" height="${t}" viewBox="0 0 ${t} ${t}" role="img" aria-label="${esc(opcoes.rotulo || "")}">
        <circle cx="${t / 2}" cy="${t / 2}" r="${r}" fill="none" stroke="var(--trilho)" stroke-width="${e}"/>${arcos}
        <text x="50%" y="46%" text-anchor="middle" class="rosca__total">${SC.num(total === 1 && !segmentos.some((s) => s.valor) ? 0 : total)}</text>
        <text x="50%" y="62%" text-anchor="middle" class="rosca__sub">${esc(opcoes.centro || "empresas")}</text>
      </svg><ul class="legenda">${legenda}</ul></div>`;
    },

    empilhada(partes) {
      const total = partes.reduce((s, x) => s + x.valor, 0) || 1;
      return `<div class="empilhada" role="img" aria-label="${esc(partes.map((p) => p.rotulo + ": " + p.valor).join(", "))}">${partes
        .filter((p) => p.valor)
        .map((p) => `<span class="${p.classe}" style="width:${((p.valor / total) * 100).toFixed(2)}%" title="${esc(p.rotulo)}: ${p.valor}"></span>`)
        .join("")}</div>`;
    },

    linha(pontos, opcoes = {}) {
      const w = opcoes.largura || 320;
      const h = opcoes.altura || 90;
      const pad = 8;
      if (pontos.length < 2) return "";
      const xs = (i) => pad + (i * (w - pad * 2)) / (pontos.length - 1);
      const ys = (v) => h - pad - v * (h - pad * 2);
      const d = pontos.map((p, i) => `${i ? "L" : "M"}${xs(i).toFixed(1)},${ys(p.valor).toFixed(1)}`).join(" ");
      const area = d + ` L${xs(pontos.length - 1).toFixed(1)},${h - pad} L${xs(0).toFixed(1)},${h - pad} Z`;
      return `<svg class="linha" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" role="img" aria-label="Evolução">
        <path d="${area}" class="linha__area"/><path d="${d}" class="linha__traco"/>
        ${pontos.map((p, i) => `<circle cx="${xs(i).toFixed(1)}" cy="${ys(p.valor).toFixed(1)}" r="3.5" class="linha__ponto"><title>${esc(p.rotulo)}: ${SC.pct(p.valor)}</title></circle>`).join("")}
      </svg>`;
    }
  };

  SC.graficos = graficos;
})();
