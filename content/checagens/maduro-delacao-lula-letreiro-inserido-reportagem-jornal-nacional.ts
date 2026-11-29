import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "maduro-delacao-lula-letreiro-inserido-reportagem-jornal-nacional",
  title: "Letreiro sobre delação de Maduro foi inserido em reportagem que não cita acordo",
  summary:
    "Vídeo junta reportagem de TV de 8/10, foto de Maduro com Lula e letreiro sobre delação. As fontes abertas não registram acordo nem crime de Lula.",
  author: "Equipe Política Diária",
  verdict: "enganoso",
  quick:
    "Enganoso. A reportagem do Jornal Nacional de 8/10 sobre novas acusações contra Maduro é real, mas o letreiro sobre delação e a foto dele com Lula foram acrescentados. O Estadão Verifica e a TV Sim Brasil não encontraram informação que confirme negociação de acordo.",
  claim: {
    text: "A defesa de Nicolás Maduro, diante do risco de prisão perpétua, quereria um acordo de delação premiada e prometeria entregar aliados, entre os quais o presidente Lula, segundo o sentido sugerido pela montagem.",
    origin:
      "Segundo o Estadão Verifica, em texto publicado no Terra em 18/11, o vídeo em duas telas circulava no Facebook; a TV Sim Brasil tratou do caso em 24/11.",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-11-29",
  checkedAt: "2026-11-29T18:24:00-03:00",
  updated: "2026-11-29",
  topic: "Mundo",
  points: [
    {
      status: "verdade",
      text: "O Departamento de Justiça dos EUA anunciou em 8/10 uma nova denúncia contra Maduro e Cilia Flores, com cinco acusações. O próprio órgão ressalva que denúncia é alegação e que os réus são presumidos inocentes.",
    },
    {
      status: "falso",
      text: "O letreiro sobre delação não vem da reportagem. Segundo a TV Sim Brasil, o Jornal Nacional não menciona delação nem colaboração, e a foto de Maduro com Lula foi somada ao vídeo.",
    },
    {
      status: "atencao",
      text: "Não há informação em fonte confiável sobre acordo de colaboração, diz o Estadão Verifica, que também não conhece irregularidade ou crime de Lula em conluio com Maduro.",
    },
  ],
  sources: [
    {
      label: "Suposta negociação de Maduro para delatar Lula é boato sem confirmação",
      publisher: "Estadão Verifica, no Terra",
      url: "https://www.terra.com.br/noticias/brasil/politica/suposta-negociacao-de-maduro-para-delatar-lula-e-boato-sem-confirmacao,bfa97a322208149bbe31da1600f5ee87zoiqs45a.html",
      kind: "agencia",
      note: "Classifica como enganoso. Descreve o vídeo em duas telas e diz que a própria reportagem usada na peça informa que os dois negam as acusações.",
      published: "2026-11-18",
    },
    {
      label: "Vídeo manipulado forja delação de Maduro que incriminaria Lula",
      publisher: "TV Sim Brasil",
      url: "https://tvsimbrasil.com.br/brasil/politica/noticia/2026/11/24/video-manipulado-forja-delacao-maduro-incriminaria-lula",
      kind: "imprensa",
      note: "Com base no UOL Confere, informa que o letreiro foi inserido e que a versão que circula omite cerca de 40 segundos, com a posição da defesa. Nesse ponto difere do Estadão Verifica, que vê a negativa no próprio trecho usado.",
      published: "2026-11-24",
    },
    {
      label: "Nicolás Maduro Moros and Cilia Adela Flores de Maduro Charged with Torture",
      publisher: "Departamento de Justiça dos EUA",
      url: "https://www.justice.gov/opa/pr/nicolas-maduro-moros-and-cilia-adela-flores-de-maduro-charged-torture",
      kind: "primaria",
      note: "Anuncia a denúncia substitutiva com cinco acusações e a presunção de inocência. O texto de 8/10 não menciona acordo, colaboração, Lula ou Brasil.",
      published: "2026-10-08",
    },
    {
      label: "Maduro Pleads Not Guilty to Torture Charges",
      publisher: "The Rio Times",
      url: "https://www.riotimesonline.com/maduro-pleads-not-guilty-us-torture-charges-hellerstein-2026/",
      kind: "imprensa",
      note: "Com base em veículos latino-americanos, relata que em 15/10 Maduro e Cilia Flores se declararam inocentes da nova acusação de tortura. Não menciona acordo.",
      published: "2026-10-15",
    },
  ],
  timeline: [
    { date: "2026-10-08", text: "O Departamento de Justiça dos EUA anuncia a nova denúncia, tema da reportagem usada no vídeo." },
    { date: "2026-10-15", text: "Maduro e Cilia Flores se declaram inocentes da acusação de tortura, segundo o Rio Times." },
    { date: "2026-11-18", text: "O Estadão Verifica publica a checagem do vídeo." },
    { date: "2026-11-24", text: "A TV Sim Brasil relata a inserção do letreiro, com base no UOL Confere." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>O vídeo descrito pelo <a href="https://www.terra.com.br/noticias/brasil/politica/suposta-negociacao-de-maduro-para-delatar-lula-e-boato-sem-confirmacao,bfa97a322208149bbe31da1600f5ee87zoiqs45a.html" target="_blank" rel="noopener noreferrer nofollow">Estadão Verifica</a> tem duas partes. Embaixo, aparece uma reportagem do Jornal Nacional de 8 de outubro. Em cima, uma foto de Maduro apertando a mão de Lula, com a frase “a casa caiu” e um texto sobre delação premiada e entrega de aliados.</p>
    <p>A <a href="https://tvsimbrasil.com.br/brasil/politica/noticia/2026/11/24/video-manipulado-forja-delacao-maduro-incriminaria-lula" target="_blank" rel="noopener noreferrer nofollow">TV Sim Brasil</a> informa que o letreiro foi colocado por fora da reportagem e que as falas da apresentadora e da repórter não tratam de delação. O letreiro também não cita Lula pelo nome: a ligação é sugerida pela foto.</p>
    <p>A reportagem tem origem em um fato real. Em 8 de outubro, o <a href="https://www.justice.gov/opa/pr/nicolas-maduro-moros-and-cilia-adela-flores-de-maduro-charged-torture" target="_blank" rel="noopener noreferrer nofollow">Departamento de Justiça dos Estados Unidos</a> anunciou uma nova denúncia, com acusações que incluem narcoterrorismo, tortura, tráfico de cocaína e armas. O comunicado não fala em acordo de colaboração.</p>

    <h2>A defesa nega as acusações</h2>
    <p>Em 15 de outubro, Maduro e Cilia Flores se declararam inocentes da acusação de tortura, segundo o <a href="https://www.riotimesonline.com/maduro-pleads-not-guilty-us-torture-charges-hellerstein-2026/" target="_blank" rel="noopener noreferrer nofollow">Rio Times</a>. O Estadão Verifica, citando a associação americana de advogados (ABA), registra que acordos de cooperação pressupõem que o réu admita culpa por algum crime.</p>
    <p>As checagens divergem em um detalhe. Para o Estadão Verifica, a reportagem usada na peça informa que os dois negam as acusações. A TV Sim Brasil, com base no UOL Confere, diz que a versão analisada cortou cerca de 40 segundos, entre eles a posição da defesa.</p>

    <h2>Por que o veredito é Enganoso</h2>
    <p>As acusações exibidas na tela existem, mas o conjunto leva a uma conclusão que as fontes não sustentam. Não há, nas fontes abertas, negociação de delação nem fato que envolva Lula em crime. Um acordo futuro não pode ser descartado por essas fontes; o que elas mostram é que não há registro dele.</p>
    <p>Outra alegação sobre a Venezuela foi tratada na checagem sobre a <a href="/checagem/venezuela-2015-prorrogacao-votacao-oposicao-venceu-nao-maduro">votação prorrogada em 2015</a>. Veja mais em <a href="/checagem">checagens</a>.</p>
  `,
};
