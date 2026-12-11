/* Dicionário de dados: colunas reconhecidas e conversão das linhas em empresas. */
(function () {
  const SC = (window.SC = window.SC || {});

  const COLUNAS = [
    { chave: "codigo", nomes: ["codi_emp", "empresa_codigo", "codigo", "cod_empresa"], tipo: "inteiro", obrigatoria: true, grupo: "Empresa", titulo: "Código da empresa", desc: "Código da empresa no Domínio." },
    { chave: "nome", nomes: ["nome_emp", "empresa_nome", "nome", "razao_social"], tipo: "texto", grupo: "Empresa", titulo: "Nome da empresa", desc: "Razão social." },
    { chave: "apelido", nomes: ["apel_emp", "apelido"], tipo: "texto", grupo: "Empresa", titulo: "Apelido", desc: "Nome curto, usado quando não há razão social." },
    { chave: "cnpj", nomes: ["cgce_emp", "cnpj"], tipo: "documento", grupo: "Empresa", titulo: "CNPJ", desc: "Inscrição da empresa." },
    { chave: "situacaoCadastro", nomes: ["status_empresa"], tipo: "texto", grupo: "Empresa", titulo: "Situação", desc: "Ativa ou inativa. Empresas inativas são ignoradas." },
    { chave: "modulos", nomes: ["modulos_uso", "modulos"], tipo: "texto", grupo: "Empresa", titulo: "Módulos em uso", desc: "Módulos marcados na empresa (FOL, FISC, CTB…). Define quais guias se aplicam." },
    { chave: "escritorio", nomes: ["nome_licenciado", "responsavel", "escritorio"], tipo: "texto", grupo: "Empresa", titulo: "Escritório", desc: "Licenciado do sistema. Aparece no topo do painel." },
    { chave: "porte", nomes: ["regime", "porte"], tipo: "porte", grupo: "Empresa", titulo: "Porte", desc: "1 = Normal, 2 = Microempresa, 3 = EPP." },
    { chave: "certificado", nomes: ["origemcertificado", "origem_certificado"], tipo: "origemCertificado", grupo: "Cadastro", titulo: "Certificado digital", desc: "Origem do certificado: 1 = da empresa, 2 = do contador. Vazio = não configurado." },

    { chave: "funcionarios", nomes: ["qtd_empregados", "funcionarios", "empregados"], tipo: "inteiro", grupo: "Folha", titulo: "Empregados", desc: "Empregados ativos." },
    { chave: "contribuintes", nomes: ["qtd_contribuintes", "contribuintes"], tipo: "inteiro", grupo: "Folha", titulo: "Contribuintes", desc: "Sócios e autônomos (pró-labore, RPA)." },
    { chave: "regimeFolha", nomes: ["mes_pagamento_empregado", "regime_folha"], tipo: "regimeFolha", grupo: "Folha", titulo: "Pagamento da folha", desc: "2 = mês seguinte (regime de caixa), 1 = no próprio mês (competência). Escolhe o guia de eSocial." },
    { chave: "dctfwebParametros", nomes: ["dctfweb_parametros"], tipo: "simNao", grupo: "Folha", titulo: "Parâmetros da DCTFWeb", desc: "SIM quando os parâmetros da DCTFWeb estão configurados." },
    { chave: "esocialS1000", nomes: ["esocial_s1000"], tipo: "simNao", grupo: "Folha", titulo: "eSocial S-1000", desc: "Informações do empregador enviadas." },
    { chave: "esocialS1005", nomes: ["esocial_s1005"], tipo: "simNao", grupo: "Folha", titulo: "eSocial S-1005", desc: "Estabelecimentos enviados." },
    { chave: "esocialS1020", nomes: ["esocial_s1020"], tipo: "simNao", grupo: "Folha", titulo: "eSocial S-1020", desc: "Lotações tributárias enviadas." },
    { chave: "calculoFolha", nomes: ["calculo_folha"], tipo: "simNao", grupo: "Folha", titulo: "Folha calculada", desc: "SIM quando há folha mensal calculada." },
    { chave: "folhaQtd", nomes: ["folha"], tipo: "inteiro", grupo: "Folha", titulo: "Folhas calculadas (relatório antigo)", desc: "Quantidade de competências com folha calculada." },
    { chave: "folhaUltimaComp", nomes: ["competencia_calculo_folha", "folha_ultima_comp"], tipo: "competencia", grupo: "Folha", titulo: "Última folha calculada", desc: "Competência do último cálculo." },
    { chave: "esocialS1299", nomes: ["esocial_s1299"], tipo: "simNao", grupo: "Folha", titulo: "eSocial S-1299", desc: "Fechamento dos eventos periódicos enviado." },
    { chave: "esocialAntigo", nomes: ["esocial"], tipo: "inteiroNulo", grupo: "Folha", titulo: "eSocial (relatório antigo)", desc: "1 = validado, 0 = enviado sem validação, vazio = sem envio." },
    { chave: "snFolha", nomes: ["simples_nacional"], tipo: "snFolha", grupo: "Folha", titulo: "Simples Nacional (Folha)", desc: "Enquadramento nos parâmetros da Folha: 1 = Não optante, 2 = Anexo I, III e V, 3 = Anexo IV. É comparado com o Fiscal." },
    { chave: "matrizFolha", nomes: ["geralancamentonaempresaf"], tipo: "inteiroNulo", grupo: "Folha", titulo: "Matriz/Filial (Folha)", desc: "Empresa em que os lançamentos da Folha são centralizados." },

    { chave: "regimeFiscalCodigo", nomes: ["regime_empresa"], tipo: "inteiroNulo", grupo: "Fiscal", titulo: "Regime federal (Fiscal)", desc: "1 = Lucro Real, 2 = Microempresa, 5 = Lucro Presumido, 8 = Imune do IRPJ. Vazio = parâmetros do Fiscal não configurados." },
    { chave: "matrizFiscal", nomes: ["geralancamentonaempresae"], tipo: "inteiroNulo", grupo: "Fiscal", titulo: "Matriz/Filial (Escrita)", desc: "Empresa em que os lançamentos do Fiscal são centralizados." },
    { chave: "snOptante", nomes: ["sn_optante"], tipo: "simNao", grupo: "Fiscal", titulo: "Optante pelo Simples", desc: "S/N nos parâmetros do Fiscal." },
    { chave: "regimeTributario", nomes: ["regime_tributario", "tributacao"], tipo: "regime", grupo: "Fiscal", titulo: "Regime tributário", desc: "SIMPLES, PRESUMIDO, REAL, MEI ou IMUNE." },
    { chave: "atividade", nomes: ["atividade", "anexo_simples"], tipo: "atividade", grupo: "Fiscal", titulo: "Atividade / anexo", desc: "COMERCIO, ANEXO III, ANEXO IV, FATOR R." },
    { chave: "receitaBruta", nomes: ["receitabruta", "receita_bruta_computado"], tipo: "simNao", grupo: "Fiscal", titulo: "Receita bruta (RBT12)", desc: "S quando a receita bruta acumulada está informada." },
    { chave: "entradas", nomes: ["total_entradas", "entradas"], tipo: "inteiro", grupo: "Fiscal", titulo: "Notas de entrada", desc: "Notas de entrada lançadas." },
    { chave: "saidas", nomes: ["total_saidas", "saidas"], tipo: "inteiro", grupo: "Fiscal", titulo: "Notas de saída", desc: "Notas de saída lançadas." },
    { chave: "servicos", nomes: ["total_servicos", "servicos"], tipo: "inteiro", grupo: "Fiscal", titulo: "Notas de serviço", desc: "Notas de serviço lançadas." },
    { chave: "ultimaApuracao", nomes: ["ultima_apuracao"], tipo: "competencia", grupo: "Fiscal", titulo: "Última apuração", desc: "Competência da última apuração." },
    { chave: "apuracaoQtd", nomes: ["apuracao"], tipo: "inteiro", grupo: "Fiscal", titulo: "Apurações (relatório antigo)", desc: "Quantidade de apurações." },
    { chave: "das", nomes: ["das"], tipo: "competencia", grupo: "Fiscal", titulo: "DAS (relatório antigo)", desc: "Última competência com Simples apurado." },

    { chave: "planoContas", nomes: ["ult_conta_n_cli_for"], tipo: "presente", grupo: "Contábil", titulo: "Plano de contas", desc: "Preenchido quando a empresa tem plano de contas próprio." },
    { chave: "planoOrigem", nomes: ["origemplanodecontas"], tipo: "inteiroNulo", grupo: "Contábil", titulo: "Origem do plano de contas", desc: "Código da empresa cujo plano de contas é usado (comum em filiais)." },
    { chave: "saldoInicial", nomes: ["data_saldo_inicial", "contabil_saldo_inicial"], tipo: "presente", grupo: "Contábil", titulo: "Saldo inicial", desc: "Data do lançamento de saldo inicial." },
    { chave: "contabilLancamentos", nomes: ["contabil_lancamentos"], tipo: "inteiro", grupo: "Contábil", titulo: "Lançamentos contábeis", desc: "Quantidade de lançamentos." },
    { chave: "integracaoFolha", nomes: ["integracao_folha"], tipo: "simNao", grupo: "Contábil", titulo: "Integração da Folha", desc: "SIM quando há lançamentos vindos da Folha." },
    { chave: "integracaoFiscal", nomes: ["integracao_fiscal"], tipo: "simNao", grupo: "Contábil", titulo: "Integração do Fiscal", desc: "SIM quando há lançamentos vindos do Fiscal." }
  ];

  const MAPA = {};
  COLUNAS.forEach((c) => c.nomes.forEach((n) => (MAPA[n] = MAPA[n] || c)));

  const texto = (v) => (v === null || v === undefined ? "" : String(v).trim());

  function competencia(v) {
    if (v === null || v === undefined || v === "") return null;
    if (v instanceof Date) return SC.comp.criar(v.getFullYear(), v.getMonth() + 1);
    if (typeof v === "number") {
      if (v > 20000 && v < 80000) {
        const d = new Date(Math.round((v - 25569) * 86400000));
        return SC.comp.criar(d.getUTCFullYear(), d.getUTCMonth() + 1);
      }
      if (v > 190001 && v < 210013) return SC.comp.criar(Math.floor(v / 100), v % 100);
      return null;
    }
    const s = texto(v);
    let m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})/.exec(s);
    if (m) return SC.comp.criar(+m[3], +m[2]);
    m = /^(\d{4})-(\d{1,2})/.exec(s);
    if (m) return SC.comp.criar(+m[1], +m[2]);
    m = /^(\d{1,2})\/(\d{4})$/.exec(s);
    if (m) return SC.comp.criar(+m[2], +m[1]);
    return null;
  }

  function inteiro(v, nulo) {
    if (v === null || v === undefined || v === "") return nulo ? null : 0;
    if (typeof v === "boolean") return v ? 1 : 0;
    const n = typeof v === "number" ? v : Number(String(v).replace(/\./g, "").replace(",", "."));
    return isNaN(n) ? (nulo ? null : 0) : Math.round(n);
  }

  function simNao(v) {
    if (v === null || v === undefined || v === "") return null;
    if (typeof v === "boolean") return v;
    if (typeof v === "number") return v !== 0;
    const s = SC.normalizar(v);
    if (["sim", "s", "yes", "y", "true", "x", "1"].includes(s)) return true;
    if (["nao", "n", "no", "false", "0"].includes(s)) return false;
    return null;
  }

  function porte(v) {
    if (v === null || v === undefined || v === "") return null;
    const n = typeof v === "number" ? v : Number(v);
    if (n === 1) return "normal";
    if (n === 2) return "me";
    if (n === 3) return "epp";
    const s = SC.normalizar(v);
    if (s.startsWith("micro") || s === "me") return "me";
    if (s.startsWith("epp") || s.includes("pequeno")) return "epp";
    if (s.startsWith("normal") || s.startsWith("demais")) return "normal";
    return null;
  }

  function regime(v) {
    const s = SC.normalizar(v);
    if (!s) return null;
    if (s.includes("mei") || s.includes("microempreendedor")) return "mei";
    if (s.includes("simples")) return "simples";
    if (s.includes("presumido")) return "presumido";
    if (s.includes("real")) return "real";
    if (s.includes("imune") || s.includes("isent")) return "imune";
    return null;
  }

  function atividade(v) {
    const s = SC.normalizar(v);
    if (!s) return null;
    if (s.includes("fator")) return "fator-r";
    if (/(^|_)(iv|4)($|_)/.test(s)) return "anexo-iv";
    if (/(^|_)(iii|3)($|_)/.test(s) || s.includes("servi")) return "anexo-iii";
    if (s.includes("comerc") || s.includes("indust") || /(^|_)(i|ii|1|2)($|_)/.test(s)) return "comercio";
    return null;
  }

  function regimeFolha(v) {
    if (v === null || v === undefined || v === "") return null;
    if (typeof v === "number") return v === 2 ? "caixa" : v === 1 ? "competencia" : null;
    const s = SC.normalizar(v);
    if (s === "2" || s.includes("caixa") || s.includes("seguinte")) return "caixa";
    if (s === "1" || s.includes("compet")) return "competencia";
    return null;
  }

  function origemCertificado(v) {
    if (v === null || v === undefined || v === "") return null;
    const n = typeof v === "number" ? v : Number(v);
    if (n === 1) return "empresa";
    if (n === 2) return "contador";
    const s = SC.normalizar(v);
    if (s.includes("empresa")) return "empresa";
    if (s.includes("contador")) return "contador";
    return "sim";
  }

  function snFolha(v) {
    if (v === null || v === undefined || v === "") return null;
    const n = typeof v === "number" ? v : Number(v);
    if (n === 1) return "nao-optante";
    if (n === 2) return "anexos-i-iii-v";
    if (n === 3) return "anexo-iv";
    const s = SC.normalizar(v);
    if (s.includes("nao")) return "nao-optante";
    if (s.includes("iv")) return "anexo-iv";
    if (s.includes("anexo")) return "anexos-i-iii-v";
    return null;
  }

  function documento(v) {
    if (v === null || v === undefined || v === "") return null;
    let s = String(typeof v === "number" ? Math.round(v) : v).replace(/\D/g, "");
    if (!s) return null;
    if (s.length > 11 && s.length < 14) s = s.padStart(14, "0");
    else if (s.length < 11) s = s.padStart(11, "0");
    return s;
  }

  const CONVERSORES = {
    snFolha,
    documento,
    texto,
    inteiro: (v) => inteiro(v, false),
    inteiroNulo: (v) => inteiro(v, true),
    competencia,
    simNao,
    porte,
    regime,
    atividade,
    regimeFolha,
    origemCertificado,
    presente: (v) => !(v === null || v === undefined || v === "")
  };

  function interpretar(matriz) {
    const avisos = [];
    let cab = -1;
    let mapa = null;
    for (let i = 0; i < Math.min(matriz.length, 15); i++) {
      const m = {};
      (matriz[i] || []).forEach((v, j) => {
        const col = MAPA[SC.normalizar(v)];
        if (col && !(col.chave in m)) m[col.chave] = j;
      });
      if ("codigo" in m) {
        cab = i;
        mapa = m;
        break;
      }
    }
    if (cab < 0) throw new Error("Não encontrei a coluna com o código da empresa (CODI_EMP). Confira se o arquivo é o relatório de implantação exportado do Domínio.");

    const presentes = new Set(Object.keys(mapa));
    const usadas = new Set(Object.values(mapa));
    const ignoradas = (matriz[cab] || []).filter((v, j) => v !== null && v !== "" && !usadas.has(j)).map(String);

    const empresas = [];
    const vistos = new Set();
    let semNome = 0;
    for (let i = cab + 1; i < matriz.length; i++) {
      const linha = matriz[i] || [];
      const e = {};
      COLUNAS.forEach((c) => {
        const j = mapa[c.chave];
        e[c.chave] = j === undefined ? null : CONVERSORES[c.tipo](linha[j]);
      });
      if (e.codigo === null || isNaN(e.codigo)) continue;
      if (e.situacaoCadastro && SC.normalizar(e.situacaoCadastro).startsWith("inativ")) continue;
      if (vistos.has(e.codigo)) {
        avisos.push(`O código ${e.codigo} aparece mais de uma vez; mantive a primeira linha.`);
        continue;
      }
      vistos.add(e.codigo);
      if (!e.nome) {
        e.nome = e.apelido || "Empresa " + e.codigo;
        if (!e.apelido) semNome++;
      }
      empresas.push(e);
    }
    if (semNome) avisos.push(`${semNome} empresa(s) vieram sem nome no arquivo e aparecem como "Empresa" e o código.`);

    const escritorio = (empresas.find((e) => e.escritorio) || {}).escritorio || "";
    const versao = presentes.has("esocialS1000") || presentes.has("regimeFiscalCodigo") ? 2 : 1;
    return { empresas, colunas: Array.from(presentes), escritorio, versao, avisos, ignoradas };
  }

  SC.layout = { COLUNAS, interpretar };
})();
