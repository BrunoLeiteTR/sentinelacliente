/* Diagnóstico: transforma cada linha do arquivo em jornadas curtas de implantação (Fiscal, Folha, Contábil). */
(function () {
  const SC = (window.SC = window.SC || {});

  const MODULOS = [
    { id: "fiscal", titulo: "Fiscal", desc: "Escrita fiscal e apuração" },
    { id: "folha", titulo: "Folha", desc: "Folha de pagamento e eSocial" },
    { id: "contabil", titulo: "Contábil", desc: "Contabilidade e integração" }
  ];
  const ROTULO_MODULO = { fiscal: "Fiscal", folha: "Folha", contabil: "Contábil", geral: "Cadastro" };

  const STATUS = {
    ok: { rotulo: "Feito", icone: "ok" },
    pendente: { rotulo: "A fazer", icone: "pendente" },
    confirmar: { rotulo: "A confirmar", icone: "manual" },
    na: { rotulo: "Não se aplica", icone: "na" }
  };

  const SITUACAO = { implantada: "Implantada", andamento: "Em andamento", naoiniciada: "Não iniciada", na: "Sem módulos" };

  const TRILHA_SIMPLES = { comercio: "simples-comercio", "anexo-iii": "simples-anexo-iii", "anexo-iv": "simples-anexo-iv", "fator-r": "simples-fator-r" };
  const ROTULO_REGIME = { simples: "Simples Nacional", mei: "MEI", presumido: "Lucro Presumido", real: "Lucro Real", imune: "Imune ou isenta", normal: "Presumido ou Real" };
  const ROTULO_ATIVIDADE = { comercio: "Comércio ou indústria", "anexo-iii": "Serviços (Anexo III)", "anexo-iv": "Serviços (Anexo IV)", "fator-r": "Serviços com Fator R" };
  const ROTULO_PORTE = { normal: "Normal", me: "Microempresa", epp: "EPP" };
  const ROTULO_REGIME_FOLHA = { caixa: "Mês seguinte (regime de caixa)", competencia: "No próprio mês (competência)" };
  const TOKEN_MODULO = { fiscal: "fisc", folha: "fol", contabil: "ctb" };

  const totalNotas = (e) => (e.entradas || 0) + (e.saidas || 0) + (e.servicos || 0);

  function regimeDoArquivo(e) {
    if (e.regimeTributario) return e.regimeTributario;
    if (e.snOptante === true) return "simples";
    if (e.regimeFiscalCodigo === 5) return "presumido";
    if (e.regimeFiscalCodigo === 1) return "real";
    if (e.regimeFiscalCodigo === 8) return "imune";
    if (e.snOptante === false && e.regimeFiscalCodigo !== null && e.regimeFiscalCodigo !== undefined) return "normal";
    return null;
  }

  function perfil(e, aj) {
    let regime = null;
    let origemRegime = null;
    const doArquivo = regimeDoArquivo(e);
    if (aj.regime) (regime = aj.regime), (origemRegime = "ajuste");
    else if (doArquivo) (regime = doArquivo), (origemRegime = "arquivo");
    else if (e.porte === "me" || e.porte === "epp") (regime = "simples"), (origemRegime = "inferido");
    else if (e.porte === "normal") (regime = "normal"), (origemRegime = "inferido");

    let atividade = null;
    let origemAtividade = null;
    if (aj.atividade) (atividade = aj.atividade), (origemAtividade = "ajuste");
    else if (e.atividade) (atividade = e.atividade), (origemAtividade = "arquivo");
    else if (e.snFolha === "anexo-iv") (atividade = "anexo-iv"), (origemAtividade = "arquivo");
    else if ((e.servicos || 0) > 0 && !((e.saidas || 0) > 0)) (atividade = "anexo-iii"), (origemAtividade = "inferido");
    else if ((e.saidas || 0) > 0) (atividade = "comercio"), (origemAtividade = "inferido");

    const regimeFolha = aj.regimeFolha || e.regimeFolha || null;
    const guiaFiscal = regime === "simples" ? "simples" : "presumido";
    return {
      regime,
      origemRegime,
      atividade,
      origemAtividade,
      regimeFolha,
      guiaFiscal,
      trilhaFiscal: regime === "simples" ? TRILHA_SIMPLES[atividade || "comercio"] : "presumido-real",
      trilhaEsocial: regimeFolha === "competencia" ? "esocial-competencia" : "esocial-caixa"
    };
  }

  function usaModulo(e, mod, aj, presentes) {
    const forcado = (aj.usa || {})[mod];
    if (forcado === true || forcado === false) return { usa: forcado, motivo: forcado ? null : "Marcado como não usado nesta empresa." };
    if (presentes.has("modulos") && e.modulos) {
      if (!SC.textoBusca(e.modulos).includes(TOKEN_MODULO[mod])) return { usa: false, motivo: `Módulo ${ROTULO_MODULO[mod]} não marcado no cadastro da empresa.` };
    }
    return { usa: true, motivo: null };
  }

  function documento(e) {
    const s = e.cnpj;
    if (!s) return { texto: null, filial: null, tipo: null };
    if (s.length === 14) {
      const ordem = s.slice(8, 12);
      return { texto: `${s.slice(0, 2)}.${s.slice(2, 5)}.${s.slice(5, 8)}/${ordem}-${s.slice(12)}`, filial: ordem !== "0001" ? ordem : null, tipo: "CNPJ" };
    }
    if (s.length === 11) return { texto: `${s.slice(0, 3)}.${s.slice(3, 6)}.${s.slice(6, 9)}-${s.slice(9)}`, filial: null, tipo: "CPF" };
    return { texto: s, filial: null, tipo: null };
  }

  /* Compara o enquadramento no Simples entre Fiscal e Folha. */
  function divergenciaSimples(e) {
    if (e.snOptante === null || e.snOptante === undefined || !e.snFolha) return null;
    const folhaOptante = e.snFolha !== "nao-optante";
    if (e.snOptante === folhaOptante) return null;
    return e.snOptante
      ? "No Fiscal a empresa é optante pelo Simples, mas na Folha está como não optante."
      : `No Fiscal a empresa não é optante pelo Simples, mas na Folha está como ${e.snFolha === "anexo-iv" ? "Anexo IV" : "Anexo I, III e V"}.`;
  }

  function diagnosticar(e, ctx) {
    const aj = ctx.ajustes || {};
    const feitos = aj.feitos || {};
    const presentes = ctx.presentes;
    const tem = (k) => presentes.has(k);
    const p = perfil(e, aj);
    const notas = totalNotas(e);
    const jornadas = [];

    const montar = (modulo, guiaId, lista, naMotivo) => {
      const guia = SC.conteudo.guia(guiaId);
      const passos = guia.passos.map((gp) => {
        const r = lista[gp.id] || ["confirmar", "O arquivo não mostra este passo. Marque quando concluir."];
        const chave = modulo + "." + gp.id;
        let status = naMotivo ? "na" : r[0];
        let motivo = naMotivo || r[1];
        let origem = r[2] || "arquivo";
        if (!naMotivo && status !== "ok" && feitos[chave]) {
          status = "ok";
          origem = "voce";
          motivo = "Marcado como feito por você em " + SC.data(feitos[chave]) + ".";
        }
        return { chave, id: gp.id, titulo: gp.titulo, resumo: gp.resumo, status, motivo, origem, modulo, guia: guiaId };
      });
      const validos = passos.filter((x) => x.status !== "na");
      const ok = validos.filter((x) => x.status === "ok").length;
      const status = !validos.length ? "na" : ok === validos.length ? "concluido" : ok ? "andamento" : "naoiniciado";
      const proximo = validos.find((x) => x.status !== "ok") || null;
      jornadas.push({ modulo, guia: guiaId, titulo: guia.titulo, passos, ok, total: validos.length, pct: validos.length ? ok / validos.length : null, status, naMotivo, proximo });
    };

    /* Fiscal */
    {
      const u = usaModulo(e, "fiscal", aj, presentes);
      const na = !u.usa ? u.motivo : p.regime === "mei" ? "MEI: não há apuração do Simples no Domínio." : null;
      const L = {};
      const movimento = notas > 0 || !!e.ultimaApuracao || (e.apuracaoQtd || 0) > 0 || !!e.das;
      if (tem("regimeFiscalCodigo")) {
        L.perfil = e.regimeFiscalCodigo !== null ? ["ok", "Parâmetros do Fiscal criados."] : ["pendente", "A empresa ainda não tem parâmetros no Fiscal."];
      } else if (movimento) L.perfil = ["ok", "A empresa já tem movimento no Fiscal.", "deduzido"];
      const perfilOk = L.perfil && L.perfil[0] === "ok";
      if (perfilOk && (movimento || e.receitaBruta === true)) L.parametros = ["ok", "Já há receita bruta, notas ou apuração.", "deduzido"];
      else if (L.perfil && !perfilOk) L.parametros = ["pendente", "Depende da importação do perfil."];
      else L.parametros = ["confirmar", "Confira os parâmetros e marque quando concluir."];
      if (p.guiaFiscal === "simples") {
        if (tem("receitaBruta") && e.receitaBruta !== null) L.receita = e.receitaBruta ? ["ok", "Receita bruta acumulada informada."] : ["pendente", "Receita bruta dos 12 meses não informada."];
      }
      L.notas = notas > 0 ? ["ok", `${SC.num(notas)} nota(s) lançada(s).`] : ["pendente", "Nenhuma nota lançada."];
      if (e.ultimaApuracao) L.apuracao = ["ok", `Última apuração: ${SC.comp.texto(e.ultimaApuracao)}.`];
      else if (e.das) L.apuracao = ["ok", `Último Simples apurado: ${SC.comp.texto(e.das)}.`];
      else if ((e.apuracaoQtd || 0) > 0) L.apuracao = ["ok", `${e.apuracaoQtd} apuração(ões) feita(s).`];
      else L.apuracao = ["pendente", notas > 0 ? "Há notas, mas nenhuma apuração." : "Nenhuma apuração feita."];
      montar("fiscal", p.guiaFiscal, L, na);
    }

    /* Folha */
    {
      const u = usaModulo(e, "folha", aj, presentes);
      const pessoas = (e.funcionarios || 0) + (e.contribuintes || 0);
      const temMovimento = pessoas > 0 || e.calculoFolha === true || (e.folhaQtd || 0) > 0 || e.esocialS1299 === true || (e.esocialAntigo !== null && e.esocialAntigo !== undefined);
      let na = !u.usa ? u.motivo : null;
      if (!na && !temMovimento && (aj.usa || {}).folha !== true) na = "Sem empregados nem sócios com pró-labore.";
      const L = {};
      if (tem("certificado") || tem("dctfwebParametros") || tem("regimeFolha")) {
        const faltas = [];
        if (tem("certificado") && !e.certificado) faltas.push("certificado digital");
        if (tem("regimeFolha") && !e.regimeFolha) faltas.push("data de pagamento");
        if (tem("dctfwebParametros") && e.dctfwebParametros === false) faltas.push("parâmetros da DCTFWeb");
        if (divergenciaSimples(e)) faltas.push("enquadramento no Simples igual ao do Fiscal");
        L.parametros = faltas.length ? ["pendente", "Falta: " + faltas.join(", ") + "."] : ["ok", `Certificado ${e.certificado === "contador" ? "do contador" : e.certificado === "empresa" ? "da empresa" : ""} configurado${e.regimeFolha ? "; pagamento " + (e.regimeFolha === "caixa" ? "no mês seguinte" : "no próprio mês") : ""}.`.replace("  ", " ")];
      } else if ((e.folhaQtd || 0) > 0) L.parametros = ["ok", "A folha já foi calculada.", "deduzido"];
      if (tem("esocialS1000")) {
        const faltam = [["S-1000", e.esocialS1000], ["S-1005", e.esocialS1005], ["S-1020", e.esocialS1020]].filter((x) => x[1] !== true).map((x) => x[0]);
        L.eventos = faltam.length ? ["pendente", "Falta enviar: " + faltam.join(", ") + "."] : ["ok", "S-1000, S-1005 e S-1020 enviados."];
      } else if ((e.esocialAntigo || 0) >= 1) L.eventos = ["ok", "Já há eventos validados no eSocial.", "deduzido"];
      if (tem("funcionarios") || tem("contribuintes")) {
        L.colaboradores = pessoas > 0 ? ["ok", [e.funcionarios ? `${e.funcionarios} empregado(s)` : "", e.contribuintes ? `${e.contribuintes} sócio(s) ou autônomo(s)` : ""].filter(Boolean).join(" e ") + "."] : ["pendente", "Nenhum colaborador cadastrado."];
      }
      if (tem("calculoFolha") && e.calculoFolha !== null) {
        L.calculo = e.calculoFolha ? ["ok", "Folha calculada" + (e.folhaUltimaComp ? ` (última: ${SC.comp.texto(e.folhaUltimaComp)}).` : ".")] : ["pendente", "Nenhuma folha mensal calculada."];
      } else if (tem("folhaQtd")) {
        L.calculo = (e.folhaQtd || 0) > 0 ? ["ok", `${e.folhaQtd} folha(s) calculada(s).`] : ["pendente", "Nenhuma folha mensal calculada."];
      }
      const calcOk = L.calculo && L.calculo[0] === "ok";
      if (tem("esocialS1299") && e.esocialS1299 !== null) {
        L.fechamento = e.esocialS1299 ? ["ok", "Fechamento (S-1299) enviado."] : ["pendente", calcOk ? "Folha calculada, mas sem fechamento no eSocial." : "Depende do cálculo da folha."];
      } else if (tem("esocialAntigo")) {
        L.fechamento = e.esocialAntigo >= 1 ? ["ok", "Eventos validados no eSocial."] : e.esocialAntigo === 0 ? ["pendente", "Eventos enviados, mas sem validação. Confira o Painel de Pendências."] : ["pendente", "Nenhum envio ao eSocial."];
      }
      montar("folha", "folha", L, na);
    }

    /* Contábil */
    {
      const u = usaModulo(e, "contabil", aj, presentes);
      const L = {};
      if (e.planoOrigem && e.planoOrigem !== e.codigo) L.plano = ["ok", `Usa o plano de contas da empresa ${e.planoOrigem}.`];
      else if (tem("planoContas")) L.plano = e.planoContas ? ["ok", "Plano de contas cadastrado."] : ["pendente", "Plano de contas não encontrado."];
      else if ((e.contabilLancamentos || 0) > 0) L.plano = ["ok", "Já há lançamentos contábeis.", "deduzido"];
      if (tem("saldoInicial")) L.saldo = e.saldoInicial ? ["ok", "Saldo inicial lançado."] : ["confirmar", "Sem lançamento de saldo inicial. Empresa nova não precisa: marque como feito."];
      if (tem("integracaoFolha") || tem("integracaoFiscal")) {
        const falta = [];
        const ativo = (m) => jornadas.some((j) => j.modulo === m && j.status !== "na");
        if (tem("integracaoFolha") && e.integracaoFolha === false && ativo("folha")) falta.push("Folha");
        if (tem("integracaoFiscal") && e.integracaoFiscal === false && ativo("fiscal")) falta.push("Fiscal");
        L.integracao = falta.length ? ["pendente", "Sem integração: " + falta.join(" e ") + "."] : ["ok", "Integração gerada."];
      } else {
        L.integracao = ["confirmar", "O relatório não mostra se a integração foi gerada. Marque quando gerar os lançamentos."];
      }
      montar("contabil", "contabil", L, u.usa ? null : u.motivo);
    }

    const aplic = jornadas.filter((j) => j.status !== "na");
    const somaOk = aplic.reduce((s, j) => s + j.ok, 0);
    const somaTotal = aplic.reduce((s, j) => s + j.total, 0);
    const score = somaTotal ? somaOk / somaTotal : null;
    const situacao = score === null ? "na" : score >= 1 ? "implantada" : score > 0 ? "andamento" : "naoiniciada";
    const pendencias = [];
    aplic.forEach((j) => j.passos.forEach((x, i) => x.status !== "ok" && x.status !== "na" && pendencias.push(Object.assign({ indice: i }, x))));
    const proxima = pendencias[0] || null;
    const porModulo = {};
    jornadas.forEach((j) => (porModulo[j.modulo] = j));
    const alertas = [];
    const div = divergenciaSimples(e);
    if (div && porModulo.folha.status !== "na")
      alertas.push({ id: "regime", titulo: "Regime diferente entre Folha e Fiscal", texto: div + " Isso muda o cálculo do INSS da empresa (CPP). Deixe os dois iguais.", guia: "folha", passo: "parametros" });
    const centraliza = [e.matrizFiscal, e.matrizFolha].find((m) => m && m !== e.codigo) || null;
    return { empresa: e, perfil: p, doc: documento(e), centraliza, jornadas, porModulo, alertas, score, situacao, pendencias, proxima, faltam: somaTotal - somaOk };
  }

  SC.regras = { MODULOS, ROTULO_MODULO, STATUS, SITUACAO, ROTULO_REGIME, ROTULO_ATIVIDADE, ROTULO_PORTE, ROTULO_REGIME_FOLHA, TRILHA_SIMPLES, diagnosticar, perfil, documento };
})();
