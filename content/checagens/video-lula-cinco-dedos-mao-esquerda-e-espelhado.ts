import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "video-lula-cinco-dedos-mao-esquerda-e-espelhado",
  title: "Vídeo de Lula com cinco dedos na mão esquerda é espelhado, dizem Aos Fatos e Lupa",
  summary:
    "Posts dizem que Lula aparece com cinco dedos na mão esquerda. Aos Fatos e Lupa mostram que o vídeo foi espelhado e a mão com cinco dedos é a direita.",
  author: "Equipe Política Diária",
  verdict: "falso",
  quick:
    "Falso. O vídeo é real, mas foi espelhado: os cinco dedos visíveis são da mão direita de Lula. O original foi publicado em 28 de novembro no perfil da primeira-dama Janja, segundo Aos Fatos e Lupa.",
  claim: {
    text: "Um vídeo mostraria o presidente Lula com cinco dedos na mão esquerda, o que seria prova de que ele teria sido substituído por um sósia.",
    origin:
      "Publicações no Facebook, no Instagram e no TikTok. Segundo a Lupa, uma delas passou de 1 mil compartilhamentos no Facebook.",
    firstSeen: "2026-12-16",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-12-20",
  checkedAt: "2026-12-20T18:17:00-03:00",
  updated: "2026-12-20",
  topic: "Governo federal",
  points: [
    {
      status: "falso",
      text: "O vídeo não mostra a mão esquerda de Lula com cinco dedos. Segundo Aos Fatos e Lupa, a gravação foi espelhada, e a mão com cinco dedos visível é a direita.",
    },
    {
      status: "verdade",
      text: "O vídeo tem origem real. As duas agências encontraram, por busca reversa, a publicação original de 28 de novembro, feita durante uma live de Lula com o deputado federal André Janones (Rede-MG), no perfil da primeira-dama Janja da Silva.",
    },
    {
      status: "verdade",
      text: "Segundo o Aos Fatos, Lula perdeu o dedo mínimo da mão esquerda em 1964, em acidente de trabalho, e imagens recentes publicadas por ele mostram a mão esquerda sem o quinto dedo.",
    },
    {
      status: "atencao",
      text: "Em setembro, a Lupa já havia checado outra imagem, do 7 de Setembro, que também simulava cinco dedos na mão esquerda do presidente por montagem. Os dois casos são independentes.",
    },
  ],
  sources: [
    {
      label: "É falso que Lula aparece em vídeo com cinco dedos na mão esquerda",
      publisher: "Aos Fatos",
      url: "https://www.aosfatos.org/noticias/lula-cinco-dedos-mao-esquerda/",
      kind: "agencia",
      note: "Mostra que o vídeo está espelhado, localiza o original de 28/11 no perfil de Janja e lembra que Lula perdeu o dedo mínimo da mão esquerda em 1964. Publicada em 16/12/2026.",
      published: "2026-12-16",
    },
    {
      label: "Vídeo de Lula é editado para simular cinco dedos na mão esquerda",
      publisher: "Agência Lupa",
      url: "https://www.agencialupa.org/verificacao/2026/12/17/video-de-lula-e-editado-para-simular-cinco-dedos-na-mao-esquerda/",
      kind: "agencia",
      note: "Chega à mesma conclusão por busca reversa: o trecho original, sem espelhamento, mostra que os cinco dedos são da mão direita. Publicada em 17/12/2026.",
      published: "2026-12-17",
    },
  ],
  timeline: [
    { date: "2026-11-28", text: "O trecho original é publicado no perfil de Janja da Silva, durante uma live de Lula com o deputado André Janones, segundo Aos Fatos e Lupa." },
    { date: "2026-12-16", text: "O Aos Fatos publica a checagem do vídeo espelhado." },
    { date: "2026-12-17", text: "A Lupa publica a própria checagem, com a mesma conclusão." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>Um vídeo que circula no Facebook, no Instagram e no TikTok mostra o presidente Luiz Inácio Lula da Silva (PT) com cinco dedos aparentes na mão esquerda. As legendas usam a imagem para sustentar a teoria de que o presidente teria sido trocado por um sósia. Segundo a <a href="https://www.agencialupa.org/verificacao/2026/12/17/video-de-lula-e-editado-para-simular-cinco-dedos-na-mao-esquerda/" target="_blank" rel="noopener noreferrer nofollow">Lupa</a>, uma das publicações passou de 1 mil compartilhamentos no Facebook.</p>
    <p>As duas agências fizeram busca reversa e chegaram à publicação original, de 28 de novembro, no perfil da primeira-dama Janja da Silva, durante uma live de Lula com o deputado André Janones. No trecho original, sem edição, os cinco dedos visíveis são da mão direita. O vídeo que circula foi espelhado, o que inverte os lados. Segundo o <a href="https://www.aosfatos.org/noticias/lula-cinco-dedos-mao-esquerda/" target="_blank" rel="noopener noreferrer nofollow">Aos Fatos</a>, Lula perdeu o dedo mínimo da mão esquerda em 1964, em um acidente de trabalho, e imagens recentes publicadas por ele mostram a mão esquerda sem o quinto dedo.</p>

    <h2>Um padrão de imagens editadas</h2>
    <p>Não é o primeiro caso. A Lupa lembra que, em setembro, uma foto de Lula no 7 de Setembro também foi alterada, por montagem, para simular cinco dedos na mão esquerda. As duas peças são independentes, e cada uma foi desmentida com o material original.</p>

    <h2>Por que o veredito é Falso</h2>
    <p>O fato central da alegação, que a mão esquerda de Lula aparece com cinco dedos, é contrariado pela gravação original e por duas agências que chegaram ao mesmo resultado de forma independente. O vídeo existe e tem origem real, mas a edição por espelhamento inverte o sentido da imagem. Por isso o selo é Falso, e não Fora de contexto.</p>
    <p>A mesma régua vale para qualquer campo político: imagens editadas para atacar ou para defender um governante, partido ou candidato recebem a mesma apuração. Veja também a checagem sobre a <a href="/checagem/foto-lula-dez-dedos-cop31-gerada-por-ia">foto de Lula com dez dedos na COP31</a>, e as demais <a href="/checagem">checagens</a>.</p>
  `,
};
