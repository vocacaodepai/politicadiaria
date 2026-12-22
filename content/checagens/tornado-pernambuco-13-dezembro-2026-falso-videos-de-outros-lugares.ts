import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "tornado-pernambuco-13-dezembro-2026-falso-videos-de-outros-lugares",
  title: "É falso que um tornado tenha atingido Pernambuco em 13 de dezembro",
  summary:
    "A Apac diz que o fenômeno não ocorreu no estado. Vídeos do compilado são da Indonésia (julho) e de Cascavel, no Paraná (novembro).",
  author: "Equipe Política Diária",
  verdict: "falso",
  quick:
    "Falso. A Apac desmentiu o tornado, e duas gravações atribuídas a Triunfo (PE) foram feitas na Indonésia e no Paraná, segundo o Aos Fatos, o R7 e O Paraná.",
  claim: {
    text: "Um tornado teria devastado cidades de Pernambuco, entre elas Triunfo, no domingo, 13 de dezembro de 2026.",
    origin: "Compilado de vídeos publicado no YouTube com a legenda “Pernambuco é devastado nesse momento 13/12/26”. O Aos Fatos contou ao menos 219 mil visualizações até 16 de dezembro.",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-12-22",
  checkedAt: "2026-12-22T08:50:00-03:00",
  updated: "2026-12-22",
  topic: "Clima",
  points: [
    {
      status: "falso",
      text: "Não houve tornado em Pernambuco em 13 de dezembro. A Agência Pernambucana de Águas e Clima (Apac) desmentiu a ocorrência, segundo o Aos Fatos.",
    },
    {
      status: "falso",
      text: "A gravação com estruturas metálicas arrancadas, atribuída a Triunfo, mostra uma zona industrial na Indonésia e foi publicada pelo R7 em 28 de julho.",
    },
    {
      status: "falso",
      text: "A outra gravação atribuída a Triunfo mostra o estrago de um temporal no Autódromo Zilmar Beux, em Cascavel (PR), em 20 de novembro.",
    },
    {
      status: "atencao",
      text: "Os vídeos são reais, mas foram feitos em outros lugares e em outras datas.",
    },
  ],
  sources: [
    {
      label: "É falso que tornado atingiu Pernambuco em 13 de dezembro de 2026",
      publisher: "Aos Fatos",
      url: "https://www.aosfatos.org/noticias/tornado-pernambuco-13-dezembro-2026/",
      kind: "agencia",
      note: "Registra o desmentido da Apac e identifica a origem de dois vídeos do compilado.",
      published: "2026-12-16",
    },
    {
      label: "Ventania arranca telhados e transforma zona industrial em cenário de destruição na Indonésia",
      publisher: "R7 Notícias",
      url: "https://noticias.r7.com/internacional/ventania-arranca-telhados-e-transforma-zona-industrial-em-cenario-de-destruicao-na-indonesia-28072026/",
      kind: "imprensa",
      note: "Reportagem de 28 de julho de 2026 com a cena de destruição em zona industrial na Indonésia; segundo o texto, os trabalhadores evacuaram a área a tempo e ninguém ficou ferido.",
      published: "2026-07-28",
    },
    {
      label: "Temporal danifica estruturas da Cascavel de Ouro",
      publisher: "O Paraná",
      url: "https://oparana.com.br/clima/temporal-provoca-estragos-no-autodromo-de-cascavel-as-vesperas-da-40a-cascavel-de-ouro/",
      kind: "imprensa",
      note: "Relata o temporal de 20 de novembro de 2026 que danificou coberturas e a sala de imprensa do Autódromo Zilmar Beux, em Cascavel.",
      published: "2026-11-20",
    },
  ],
  timeline: [
    { date: "2026-07-28", text: "O R7 publica a reportagem sobre a ventania na zona industrial da Indonésia." },
    { date: "2026-11-20", text: "Um temporal danifica estruturas do Autódromo Zilmar Beux, em Cascavel (PR)." },
    { date: "2026-12-13", text: "É a data que a legenda do compilado atribui ao suposto tornado em Pernambuco." },
    { date: "2026-12-16", text: "O Aos Fatos publica a checagem, com o desmentido da Apac." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>Segundo o <a href="https://www.aosfatos.org/noticias/tornado-pernambuco-13-dezembro-2026/" target="_blank" rel="noopener noreferrer nofollow">Aos Fatos</a>, a Apac informou que o fenômeno não ocorreu em Pernambuco. O compilado que circulou com a data de 13 de dezembro reúne gravações de outros lugares.</p>
    <p>A cena de estruturas metálicas arrancadas, atribuída ao município de Triunfo, corresponde a uma <a href="https://noticias.r7.com/internacional/ventania-arranca-telhados-e-transforma-zona-industrial-em-cenario-de-destruicao-na-indonesia-28072026/" target="_blank" rel="noopener noreferrer nofollow">reportagem do R7 de 28 de julho</a> sobre uma zona industrial na Indonésia. A outra gravação mostra o <a href="https://oparana.com.br/clima/temporal-provoca-estragos-no-autodromo-de-cascavel-as-vesperas-da-40a-cascavel-de-ouro/" target="_blank" rel="noopener noreferrer nofollow">temporal de 20 de novembro no autódromo de Cascavel</a>, no Paraná, que danificou coberturas e a área de imprensa.</p>

    <h2>Por que o veredito é Falso</h2>
    <p>O fato central, um tornado em Pernambuco em 13 de dezembro, é contrariado pela agência estadual de clima. Os vídeos têm origem, local e data identificados, e nenhum deles é do estado. Leia outras <a href="/checagem">checagens</a>.</p>
  `,
};
