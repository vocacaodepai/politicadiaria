import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "imagem-milei-rindo-de-lula-no-mercosul-feita-com-ia",
  title: "É falsa a imagem de Milei rindo de Lula na cúpula do Mercosul",
  summary:
    "Imagem que mostra Milei rindo enquanto Lula bate na mesa foi criada com inteligência artificial, segundo a Lupa e o Estadão Verifica.",
  author: "Equipe Política Diária",
  verdict: "falso",
  quick:
    "Falso. A imagem de Milei rindo de Lula na cúpula do Mercosul foi gerada com inteligência artificial, segundo a Lupa e o Estadão Verifica. As duas checagens encontraram a marca d’água de ferramenta do Google, e os presidentes estavam em lados opostos da mesa.",
  claim: {
    text: "Uma foto mostraria Javier Milei rindo de Lula durante reunião do Mercosul, enquanto o brasileiro bate na mesa.",
    origin:
      "Segundo a Lupa, a imagem circulou no TikTok, no X e no Instagram, com uma frase de deboche atribuída a Milei.",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-12-13",
  checkedAt: "2026-12-13T09:25:00-03:00",
  updated: "2026-12-13",
  topic: "Internacional",
  points: [
    {
      status: "verdade",
      text: "Lula e Milei participaram da cúpula do Mercosul em Montevidéu, em 4 de dezembro. Segundo a Lupa, o brasileiro bateu na mesa ao defender a integração regional, em cena diferente da imagem.",
    },
    {
      status: "falso",
      text: "A foto em que Milei aparece rindo ao lado de Lula foi feita com inteligência artificial, segundo a Lupa e o Estadão Verifica.",
    },
    {
      status: "atencao",
      text: "Detectores de IA têm limites. Aqui o resultado se soma às imagens oficiais, que mostram os dois em lados opostos da mesa.",
    },
  ],
  sources: [
    {
      label: "É falsa imagem de Milei rindo de Lula durante reunião do Mercosul",
      publisher: "Lupa",
      url: "https://www.agencialupa.org/verificacao/2026/12/11/e-falsa-imagem-de-milei-rindo-de-lula-durante-reuniao-do-mercosul/",
      kind: "agencia",
      note: "Aponta a marca SynthID, do Google, e 95,5% de probabilidade de IA na ferramenta Hive Moderation; compara com fotos oficiais do bloco.",
      published: "2026-12-11",
    },
    {
      label: "Foto que mostra Milei rindo de Lula em cúpula do Mercosul foi criada com inteligência artificial",
      publisher: "Estadão Verifica (no Terra)",
      url: "https://www.terra.com.br/noticias/brasil/politica/foto-que-mostra-milei-rindo-de-lula-em-cupula-do-mercosul-foi-criada-com-inteligencia-artificial,39bf2cfd3713ca15782c174f4ad966c6lpkbs0ke.html",
      kind: "agencia",
      note: "Encontrou a marca d’água do Google e informa que os dois não se cumprimentaram e ficaram em lados opostos da mesa.",
      published: "2026-12-10",
    },
  ],
  timeline: [
    { date: "2026-12-04", text: "Lula e Milei participam da cúpula do Mercosul em Montevidéu." },
    { date: "2026-12-10", text: "O Estadão Verifica publica a checagem da imagem." },
    { date: "2026-12-11", text: "A Lupa também conclui que a imagem foi criada com inteligência artificial." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>A <a href="https://www.agencialupa.org/verificacao/2026/12/11/e-falsa-imagem-de-milei-rindo-de-lula-durante-reuniao-do-mercosul/" target="_blank" rel="noopener noreferrer nofollow">Lupa</a> submeteu a imagem a duas verificações. O SynthID, sistema do Google que reconhece a marca invisível de suas ferramentas, indicou que ela foi gerada ou alterada com IA da empresa. A Hive Moderation apontou 95,5% de probabilidade de conteúdo artificial.</p>
    <p>O <a href="https://www.terra.com.br/noticias/brasil/politica/foto-que-mostra-milei-rindo-de-lula-em-cupula-do-mercosul-foi-criada-com-inteligencia-artificial,39bf2cfd3713ca15782c174f4ad966c6lpkbs0ke.html" target="_blank" rel="noopener noreferrer nofollow">Estadão Verifica</a> chegou ao mesmo resultado com o detector do Google. Segundo a checagem, os dois presidentes evitaram um ao outro na cúpula e se sentaram em lados opostos da mesa, como mostram as imagens oficiais do bloco.</p>
    <p>Segundo a Lupa, Lula de fato bateu na mesa enquanto defendia a integração regional, o que ajuda o boato a parecer verdadeiro. A cena real não é a da imagem que circula.</p>

    <h2>Por que o veredito é Falso</h2>
    <p>A foto mostra um momento que não aconteceu daquela forma e acrescenta uma reação de Milei criada por computador. Desconfie de imagem de reunião oficial sem autor nem agência identificados e compare com o material do próprio encontro. Sobre a cúpula, leia o que <a href="/noticias/lula-mercosul-brasil-negociar-sozinho-milei">Lula disse sobre negociar sozinho</a> e veja outras <a href="/checagem">checagens</a>.</p>
  `,
};
