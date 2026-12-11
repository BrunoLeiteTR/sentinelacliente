/* Sentinela Cliente — configurações editáveis pela equipe. */
window.SC_CONFIG = {
  produto: "Sentinela Cliente",
  marca: "Domínio · Thomson Reuters",
  versao: "1.1.0",
  /* Faixa de aviso no topo enquanto o painel está em validação interna. */
  validacao: { ativa: true, texto: "Versão de validação · uso interno, não distribuir a clientes" },
  /* Endereço do repositório no GitHub (ex.: "https://github.com/tr/sentinela-cliente"). Preenchido = mostra o botão "Reportar". */
  repositorio: "https://github.com/BrunoLeiteTR/sentinelacliente",
  /* Caminho do SVG oficial do logotipo (ex.: "assets/marca/thomson-reuters.svg"). Vazio = nome em texto. */
  logo: "",
  suporte: {
    horario: "Das 8h às 18h (almoço das 12h às 13h30)",
    telefones: ["19 4003-0781", "0800 04744363"],
    centralSolucoes: "https://suporte.dominioatendimento.com/central/faces/central-solucoes.html",
    academy: "https://suporte.dominioatendimento.com/sgsc/faces/academy.html?modulo=0"
  },
  exportacao: [
    "No Domínio, gere o Relatório de Implementação.",
    "Salve o resultado em Excel (.xls ou .xlsx) ou CSV.",
    "Arraste o arquivo para o Sentinela Cliente."
  ]
};
