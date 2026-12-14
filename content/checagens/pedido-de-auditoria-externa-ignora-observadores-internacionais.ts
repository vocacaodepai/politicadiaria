import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "pedido-de-auditoria-externa-ignora-observadores-internacionais",
  title: "Post que pede auditoria externa omite que houve observadores",
  summary:
    "Vídeo com boletins de urna sugere fraude e cobra verificação internacional. A OEA acompanhou o 2º turno e não viu dúvida sobre os dados oficiais.",
  author: "Equipe Política Diária",
  verdict: "enganoso",
  quick:
    "Enganoso. Organizações internacionais acompanharam a eleição. A OEA declarou não ter dúvidas sobre a integridade dos dados do TSE, embora tenha apontado problemas no processo.",
  claim: {
    text: "Boletins de urna mostrariam vitória de Flávio Bolsonaro, e seria preciso uma verificação independente por especialistas e entidades como a OEA e o Centro Carter.",
    origin: "Vídeo compartilhado em redes sociais e checado pelo Estadão Verifica em 7 de dezembro.",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-12-14",
  checkedAt: "2026-12-14T09:19:00-03:00",
  updated: "2026-12-14",
  topic: "Eleições 2026",
  points: [
    {
      status: "verdade",
      text: "O relatório preliminar da OEA apontou problemas, como o volume de ações judiciais, decisões individuais de ministros do TSE e do STF e dificuldades com a prorrogação da votação.",
    },
    {
      status: "falso",
      text: "Não é certo sugerir que faltou olhar de fora. A OEA levou 88 observadores ao 2º turno e não teve dúvidas sobre a integridade dos dados oficiais.",
    },
    {
      status: "falso",
      text: "Boletins de poucas urnas não permitem concluir quem venceu a eleição, segundo o Estadão Verifica.",
    },
    {
      status: "atencao",
      text: "O relatório da OEA divulgado em 27 de outubro é preliminar. Já o IFES, citado nos posts, publicou dados sem julgar o resultado e não aparece na lista de missões do TSE, segundo o Estadão Verifica.",
    },
  ],
  sources: [
    {
      label: "Post pede fiscalização internacional de eleições a entidades que já avalizaram processo e resultado",
      publisher: "Terra (Estadão Verifica)",
      url: "https://www.terra.com.br/noticias/brasil/politica/post-pede-fiscalizacao-internacional-de-eleicoes-a-entidades-que-ja-avalizaram-processo-e-resultado,9ba59a61d2dc370cc04bfdbfddfd79acqfohxk30.html",
      kind: "agencia",
      note: "Reúne as manifestações da OEA, do International IDEA e do Centro Carter e explica o limite dos boletins exibidos.",
      published: "2026-12-07",
    },
    {
      label: "OEA reconhece eleições presidenciais de 2026",
      publisher: "Diário do Pará",
      url: "https://diariodopara.com.br/eleicoes-2026/oea-reconhece-resultado-das-eleicoes-no-brasil-e-confirma-integridade-dos-dados-oficiais/",
      kind: "imprensa",
      note: "Detalha o relatório preliminar, o número de observadores e os pontos de atenção.",
      published: "2026-10-29",
    },
  ],
  timeline: [
    { date: "2026-10-25", text: "2º turno da eleição presidencial." },
    { date: "2026-10-27", text: "A missão da OEA divulga o relatório preliminar." },
    { date: "2026-12-07", text: "O Estadão Verifica checa o vídeo que pede verificação internacional." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>Segundo o <a href="https://diariodopara.com.br/eleicoes-2026/oea-reconhece-resultado-das-eleicoes-no-brasil-e-confirma-integridade-dos-dados-oficiais/" target="_blank" rel="noopener noreferrer nofollow">relatório preliminar da OEA</a>, os dados oficiais do TSE correspondem ao que os observadores coletaram. A missão teve 179 pessoas ao longo de todo o processo, 88 delas no 2º turno, e esteve em 977 seções no dia da votação.</p>
    <p>O mesmo relatório recomendou melhorias. Entre os pontos de atenção estão o número de ações e pedidos de direito de resposta, decisões individuais que geraram incerteza jurídica e os problemas causados pela ampliação do horário de votação no 2º turno.</p>
    <p>O <a href="https://www.terra.com.br/noticias/brasil/politica/post-pede-fiscalizacao-internacional-de-eleicoes-a-entidades-que-ja-avalizaram-processo-e-resultado,9ba59a61d2dc370cc04bfdbfddfd79acqfohxk30.html" target="_blank" rel="noopener noreferrer nofollow">Estadão Verifica</a> registra que o International IDEA e a missão de especialistas do Centro Carter também elogiaram a condução da eleição. O NDI, outra entidade citada, não faz esse tipo de verificação.</p>

    <h2>Por que o veredito é Enganoso</h2>
    <p>Pedir fiscalização é uma posição legítima. O problema está em apresentar o pedido como se nenhuma entidade externa tivesse acompanhado a votação, e em usar poucos boletins para sugerir fraude. Já tratamos de argumento parecido nas checagens sobre <a href="/checagem/soma-tres-boletins-urna-teixeira-de-freitas-nao-comprova-fraude">três boletins de Teixeira de Freitas</a> e sobre <a href="/checagem/votacao-unanime-106-secoes-zero-voto-flavio-nao-prova-fraude">seções sem votos para Flávio</a>. Os resultados estão no painel de <a href="/eleicoes">Eleições 2026</a>.</p>
  `,
};
