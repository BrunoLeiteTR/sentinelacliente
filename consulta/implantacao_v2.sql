/* =====================================================================
   SENTINELA CLIENTE - Relatorio de Implementacao - CONSULTA v2
   ---------------------------------------------------------------------
   Parametro: :COMP  = competencia de referencia (ultimo dia do mes).
   Banco:     Dominio (Sybase SQL Anywhere, esquema BETHADBA).

   Compatibilidade: mantem TODAS as colunas da consulta v1 com o mesmo
   nome. O painel reconhece as colunas novas automaticamente; colunas
   ausentes nao quebram nada (as etapas ficam "A confirmar").

   Situacao de cada coluna:
     [v1]       ja existia e foi mantida
     [v1 corr]  ja existia, com correcao
     [v2]       nova, usa apenas tabelas ja usadas na v1
     [VALIDAR]  nova, nomes de tabela/coluna precisam ser conferidos
                no banco antes de usar (bloco comentado no final)

   Exporte o resultado em Excel (.xls/.xlsx) ou CSV e carregue no painel.
   ===================================================================== */

SELECT
/* ---------- Empresa ---------- */
EMPRESA_CODIGO    = GEEMPRE.CODI_EMP,                                   /* [v1] */
EMPRESA_NOME      = GEEMPRE.NOME_EMP,                                   /* [v1] */
CNPJ              = GEEMPRE.CGCE_EMP,                                   /* [v2] inscricao da empresa */
ORIGEM            = 'CONTABIL',                                         /* [v1] */
UTILIZA_PARAMETRO = '',                                                 /* [v1] */
RESPONSAVEL       = (SELECT FIRST GEPROP.NOME_PRO
                       FROM BETHADBA.GEPROP),                           /* [v1] escritorio licenciado */
COMPETENCIA_REF   = :COMP,                                              /* [v2] define o que esta "em dia" */

/* REGIME = porte da empresa (1 Normal, 2 ME, 3 EPP). Nome mantido por compatibilidade. */
REGIME            = (SELECT MAX(FOVIGENCIA_REGIME.REGIME_FEDERAL)
                       FROM BETHADBA.FOVIGENCIA_REGIME
                      WHERE FOVIGENCIA_REGIME.CODI_EMP = GEEMPRE.CODI_EMP
                        AND FOVIGENCIA_REGIME.COMPETENCIA = (SELECT MAX(REGIME.COMPETENCIA)
                                                               FROM BETHADBA.FOVIGENCIA_REGIME AS REGIME
                                                              WHERE REGIME.CODI_EMP = GEEMPRE.CODI_EMP
                                                                AND REGIME.COMPETENCIA <= :COMP)),   /* [v1] */

/* ---------- Folha ---------- */
FUNCIONARIOS      = ISNULL((SELECT COUNT(C.I_EMPREGADOS)
                              FROM BETHADBA.FOEMPREGADOS AS C
                             WHERE C.CODI_EMP = GEEMPRE.CODI_EMP
                               AND NOT EXISTS (SELECT 1
                                                 FROM BETHADBA.FORESCISOES
                                                WHERE FORESCISOES.CODI_EMP     = C.CODI_EMP
                                                  AND FORESCISOES.I_EMPREGADOS = C.I_EMPREGADOS
                                                  AND FORESCISOES.DEMISSAO     < :COMP)),0),          /* [v1] */

/* Quantidade de competencias com folha mensal calculada */
FOLHA             = ISNULL((SELECT COUNT(DISTINCT BAS.COMPETENCIA)
                              FROM BETHADBA.FOBASESSERV AS BAS
                             WHERE BAS.CODI_EMP     = GEEMPRE.CODI_EMP
                               AND BAS.COMPETENCIA  <= :COMP
                               AND BAS.TIPO_PROCESS = 11
                               AND BAS.RATEIO       = 0),0),                                          /* [v1] */

FOLHA_ULTIMA_COMP = (SELECT MAX(BAS.COMPETENCIA)
                       FROM BETHADBA.FOBASESSERV AS BAS
                      WHERE BAS.CODI_EMP     = GEEMPRE.CODI_EMP
                        AND BAS.COMPETENCIA  <= :COMP
                        AND BAS.TIPO_PROCESS = 11
                        AND BAS.RATEIO       = 0),                                                    /* [v2] */

FERIAS            = ISNULL((SELECT COUNT(*)
                              FROM BETHADBA.FOBASESSERV AS BAS
                             WHERE BAS.CODI_EMP     = GEEMPRE.CODI_EMP
                               AND BAS.COMPETENCIA  <= :COMP
                               AND BAS.TIPO_PROCESS = 60
                               AND BAS.RATEIO       = 0),0),                                          /* [v1 corr] juncao com FOEMPREGADOS era redundante */

/* Correcao: a v1 nao ligava o empregado da base (BAS.I_EMPREGADOS) ao FUN,
   o que contava a competencia sempre que QUALQUER empregado estivesse demitido. */
RESCISAO          = ISNULL((SELECT COUNT(DISTINCT BAS.COMPETENCIA)
                              FROM BETHADBA.FOBASESSERV AS BAS, BETHADBA.FOEMPREGADOS AS FUN
                             WHERE BAS.CODI_EMP       = GEEMPRE.CODI_EMP
                               AND FUN.CODI_EMP       = BAS.CODI_EMP
                               AND FUN.I_EMPREGADOS   = BAS.I_EMPREGADOS
                               AND BAS.COMPETENCIA    <= :COMP
                               AND BAS.TIPO_PROCESS   = 11
                               AND FUN.I_AFASTAMENTOS = 8
                               AND BAS.SITUACAO_MES   = 8
                               AND BAS.RATEIO         = 0),0),                                        /* [v1 corr] */

/* 1 = ha evento validado; 0 = enviado sem validacao; vazio = nenhum envio */
ESOCIAL           = (SELECT MAX(FOESOCIAL_DADOS_EVENTOS.VALIDADO)
                       FROM BETHADBA.FOESOCIAL_DADOS_EVENTOS
                      WHERE FOESOCIAL_DADOS_EVENTOS.CODI_EMP = GEEMPRE.CODI_EMP
                        AND FOESOCIAL_DADOS_EVENTOS.I_EVENTO_ESOCIAL IN (1200,1299)),               /* [v1] ver nota 1 */

DCTFWEB           = (SELECT MAX(GEGUIA_CONTRIBUICAO_PREVIDENCIARIA.COMPETENCIA)
                       FROM BETHADBA.GEGUIA_CONTRIBUICAO_PREVIDENCIARIA
                      WHERE GEGUIA_CONTRIBUICAO_PREVIDENCIARIA.CODI_EMP = GEEMPRE.CODI_EMP
                        AND GEGUIA_CONTRIBUICAO_PREVIDENCIARIA.COMPETENCIA <= :COMP),              /* [v1] */

/* ---------- Fiscal ---------- */
APURACAO          = ISNULL((SELECT COUNT(*)
                              FROM BETHADBA.EFAPURACAO
                             WHERE EFAPURACAO.CODI_EMP = GEEMPRE.CODI_EMP
                               AND EFAPURACAO.DATA_APU <= :COMP),0),                                 /* [v1] */

RECEITA_BRUTA     = (SELECT MAX(EFSDOIMP_SIMPLES_NACIONAL.DATA_SIM)
                       FROM BETHADBA.EFSDOIMP_SIMPLES_NACIONAL
                      WHERE EFSDOIMP_SIMPLES_NACIONAL.CODI_EMP = GEEMPRE.CODI_EMP
                        AND EFSDOIMP_SIMPLES_NACIONAL.DATA_SIM <= :COMP),                            /* [v1] */

RECEITA_BRUTA_COMPUTADO = IF RECEITA_BRUTA IS NULL THEN 'NAO' ELSE 'SIM' ENDIF,                     /* [v1] */

DAS               = (SELECT MAX(EFSDOIMP.DATA_SIM)
                       FROM BETHADBA.EFSDOIMP
                      WHERE EFSDOIMP.CODI_EMP = GEEMPRE.CODI_EMP
                        AND EFSDOIMP.CODI_IMP = 44
                        AND EFSDOIMP.DATA_SIM <= :COMP),                                             /* [v1] */

ENTRADAS          = ISNULL((SELECT COUNT(EFENTRADAS.CODI_ENT)
                              FROM BETHADBA.EFENTRADAS
                             WHERE EFENTRADAS.CODI_EMP = GEEMPRE.CODI_EMP
                               AND EFENTRADAS.DENT_ENT <= :COMP),0),                                 /* [v1] */

SAIDAS            = ISNULL((SELECT COUNT(EFSAIDAS.CODI_SAI)
                              FROM BETHADBA.EFSAIDAS
                             WHERE EFSAIDAS.CODI_EMP = GEEMPRE.CODI_EMP
                               AND EFSAIDAS.DSAI_SAI <= :COMP),0),                                   /* [v1] */

SERVICOS          = ISNULL((SELECT COUNT(EFSERVICOS.CODI_SER)
                              FROM BETHADBA.EFSERVICOS
                             WHERE EFSERVICOS.CODI_EMP = GEEMPRE.CODI_EMP
                               AND EFSERVICOS.DSER_SER <= :COMP),0),                                 /* [v1] */

/* Renomeada: a v1 chamava de EFD_CONTRIBUICOES, mas a tabela e da EFD-Reinf.
   O painel aceita os dois nomes. */
EFD_REINF         = (SELECT MAX(EFD_REINF_ENVIO_ARQUIVOS.COMPETENCIA)
                       FROM BETHADBA.EFD_REINF_ENVIO_ARQUIVOS
                      WHERE EFD_REINF_ENVIO_ARQUIVOS.CODI_EMP = GEEMPRE.CODI_EMP
                        AND EFD_REINF_ENVIO_ARQUIVOS.COMPETENCIA <= :COMP)                           /* [v1 corr] */

/* =====================================================================
   BLOCO OPCIONAL [VALIDAR]
   Confira os nomes no banco (ex.: SELECT TOP 1 * FROM BETHADBA.<TABELA>)
   e copie para cima, antes do FROM, separando com virgula.
   ---------------------------------------------------------------------

,REGIME_TRIBUTARIO = ...      -- SIMPLES / PRESUMIDO / REAL / MEI / IMUNE
                              -- origem: vigencia de parametros do Fiscal (Controle > Parametros)
                              -- escolhe a trilha fiscal sem depender do porte

,ATIVIDADE         = ...      -- COMERCIO / INDUSTRIA / ANEXO III / ANEXO IV / FATOR R
                              -- origem: anexo do Simples nos parametros do Fiscal

,REGIME_FOLHA      = ...      -- CAIXA (5o dia util) ou COMPETENCIA (ultimo dia util)
                              -- origem: Parametros da Folha > Pagamento

,CONTRIBUINTES     = ISNULL((SELECT COUNT(*) FROM BETHADBA.FOEMPREGADOS AS C
                              WHERE C.CODI_EMP = GEEMPRE.CODI_EMP
                                AND C.TIPO_EPR <> 1),0)            -- socios/autonomos (conferir TIPO_EPR)

,ESOCIAL_ULTIMA_COMP = (SELECT MAX(E.COMPETENCIA)                  -- conferir nome da coluna de competencia
                          FROM BETHADBA.FOESOCIAL_DADOS_EVENTOS AS E
                         WHERE E.CODI_EMP = GEEMPRE.CODI_EMP
                           AND E.I_EVENTO_ESOCIAL = 1299
                           AND E.VALIDADO = 1)

,PERFIL_IMPORTADO     = ...   -- SIM/NAO: empresa recebeu importacao de perfil
,CERTIFICADO_VALIDADE = ...   -- data de validade do certificado (empresa ou contador)
,INICIO_DOMINIO       = ...   -- Parametros > Personaliza > inicio de utilizacao
,VALOR_FOLHA_INFORMADO = ...  -- SIM/NAO: valor da folha 12 meses no Fiscal (PGDAS-D)
,MODULOS              = ...   -- texto com os modulos marcados (ex.: FOLHA,FISCAL,CONTABIL)

,CONTABIL_LANCAMENTOS  = ...  -- quantidade de lancamentos contabeis ate :COMP
,CONTABIL_ULTIMO_LANC  = ...  -- data do ultimo lancamento contabil
,CONTABIL_SALDO_INICIAL = ... -- SIM/NAO: ha lancamento de saldo inicial
,INTEGRACAO_FOLHA      = ...  -- SIM/NAO: ha lancamento com origem na Folha
,INTEGRACAO_FISCAL     = ...  -- SIM/NAO: ha lancamento com origem no Fiscal
   ===================================================================== */

FROM BETHADBA.GEEMPRE
WHERE GEEMPRE.STAT_EMP = 'A'
ORDER BY GEEMPRE.CODI_EMP

/* NOTAS
   1. ESOCIAL: no arquivo de 11/2026, 58 empresas tinham guia DCTFWeb em dia,
      mas so 22 tinham evento S-1200/S-1299 validado. Vale conferir se
      I_EVENTO_ESOCIAL usa mesmo os codigos 1200/1299 ou um codigo interno.
      Enquanto isso, o painel trata "DCTFWeb em dia sem eSocial" como
      "A confirmar", e nao como pendencia.
   2. RESPONSAVEL: GEPROP tem uma linha (o licenciado). O FIRST evita erro
      caso exista mais de uma.
*/
