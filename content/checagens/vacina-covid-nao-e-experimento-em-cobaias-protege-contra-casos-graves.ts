import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "vacina-covid-nao-e-experimento-em-cobaias-protege-contra-casos-graves",
  title: "É falso que a vacina contra Covid não tem eficácia nem segurança",
  summary:
    "Vídeo diz que a população é cobaia de vacinas sem eficácia e sem segurança. Ministério da Saúde e estudo científico mostram que elas protegem.",
  author: "Equipe Política Diária",
  verdict: "falso",
  quick:
    "Falso. As vacinas contra Covid-19 passaram por ensaios clínicos e, segundo o Ministério da Saúde, seguem protegendo contra casos graves. Um estudo publicado em 2025 estima mais de 2,5 milhões de mortes evitadas no mundo entre 2020 e 2024.",
  claim: {
    text: "A população estaria sendo coagida de novo a tomar vacina contra Covid-19, como cobaia de um produto sem eficácia e sem segurança.",
    origin: "Vídeo no Instagram, com 349 mil visualizações até 11 de dezembro, segundo a Lupa.",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-12-13",
  checkedAt: "2026-12-13T18:20:00-03:00",
  updated: "2026-12-13",
  topic: "Saúde",
  points: [
    {
      status: "verdade",
      text: "O Ministério da Saúde reforçou em dezembro a vacinação contra Covid-19 de crianças, idosos e gestantes, por causa do aumento de casos graves da doença.",
    },
    {
      status: "falso",
      text: "As vacinas não são um produto sem eficácia e sem segurança. Elas passaram por ensaios clínicos antes de chegar à população, segundo a Lupa, e protegem contra formas graves.",
    },
    {
      status: "atencao",
      text: "A estimativa de vidas salvas é de um modelo estatístico, com intervalo de 1,4 milhão a 4 milhões de mortes evitadas.",
    },
  ],
  sources: [
    {
      label: "Covid-19: Ministério da Saúde mantém alerta para aumento de casos e reforça a vacinação dos grupos recomendados",
      publisher: "Ministério da Saúde",
      url: "https://www.gov.br/saude/pt-br/assuntos/noticias/2026/dezembro/covid-19-ministerio-da-saude-mantem-alerta-para-aumento-de-casos-da-doenca-reforca-a-prevencao-e-a-vacinacao-dos-grupos-recomendados",
      kind: "primaria",
      note: "Informa que as vacinas do SUS protegem contra as linhagens em circulação, sobretudo contra casos graves, e que fazem parte do calendário nacional para crianças, gestantes e idosos desde 2024.",
      published: "2026-12-11",
    },
    {
      label: "Global Estimates of Lives and Life-Years Saved by COVID-19 Vaccination During 2020-2024",
      publisher: "JAMA Health Forum",
      url: "https://jamanetwork.com/journals/jama-health-forum/fullarticle/2836434",
      kind: "referencia",
      note: "Estima mais de 2,5 milhões de mortes evitadas no mundo entre 2020 e 2024.",
      published: "2025-07-25",
    },
    {
      label: "É falso que população esteja sendo coagida a tomar vacina contra Covid-19",
      publisher: "Lupa",
      url: "https://www.agencialupa.org/jornalismo/2026/12/11/e-falso-que-populacao-esteja-sendo-coagida-a-tomar-vacinar-contra-covid-19/",
      kind: "agencia",
      note: "Descreve o vídeo, o alcance e os ensaios clínicos que as vacinas passaram antes da aplicação.",
      published: "2026-12-11",
    },
  ],
  timeline: [
    { date: "2025-07-25", text: "Estudo no JAMA Health Forum estima as mortes evitadas pela vacinação entre 2020 e 2024." },
    { date: "2026-12-11", text: "Ministério da Saúde mantém o alerta para casos de Covid-19 e a Lupa desmente o vídeo." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>Segundo o <a href="https://www.gov.br/saude/pt-br/assuntos/noticias/2026/dezembro/covid-19-ministerio-da-saude-mantem-alerta-para-aumento-de-casos-da-doenca-reforca-a-prevencao-e-a-vacinacao-dos-grupos-recomendados" target="_blank" rel="noopener noreferrer nofollow">Ministério da Saúde</a>, os casos de Síndrome Respiratória Aguda Grave por Covid-19 crescem há seis semanas. A pasta afirma que as vacinas oferecidas pelo SUS continuam protegendo contra as linhagens em circulação, em especial contra casos graves e internações.</p>
    <p>Desde 2024, a vacina faz parte do Calendário Nacional de Vacinação de crianças, gestantes e idosos, os públicos mais vulneráveis, seguindo recomendação da Organização Mundial da Saúde. Neste ano foram aplicadas 9,2 milhões de doses.</p>
    <p>Um estudo publicado no <a href="https://jamanetwork.com/journals/jama-health-forum/fullarticle/2836434" target="_blank" rel="noopener noreferrer nofollow">JAMA Health Forum</a> estima que a vacinação evitou mais de 2,5 milhões de mortes no mundo entre 2020 e 2024. A <a href="https://www.agencialupa.org/jornalismo/2026/12/11/e-falso-que-populacao-esteja-sendo-coagida-a-tomar-vacinar-contra-covid-19/" target="_blank" rel="noopener noreferrer nofollow">Lupa</a> registra que os imunizantes passaram por ensaios clínicos antes de chegar à população geral, o que desmente a ideia de cobaias.</p>

    <h2>Por que o veredito é Falso</h2>
    <p>O vídeo afirma que as vacinas não têm eficácia nem segurança. O dado oficial do Ministério da Saúde e a pesquisa publicada apontam proteção contra formas graves. A campanha atual mira grupos de risco, num momento de alta de casos.</p>
    <p>Quem tem dúvida sobre o próprio caso deve perguntar na unidade de saúde. Veja outras <a href="/checagem">checagens</a> da redação.</p>
  `,
};
