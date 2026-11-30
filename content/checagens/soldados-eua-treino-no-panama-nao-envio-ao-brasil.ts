import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "soldados-eua-treino-no-panama-nao-envio-ao-brasil",
  title: "Soldados dos EUA citados em post foram destacados ao Panamá, não ao Brasil",
  summary:
    "Notícia sobre militares dos EUA na América Latina é anterior ao 2º turno e cita o Panamá. Não mostra envio de tropas ao Brasil após a eleição de Lula.",
  author: "Equipe Política Diária",
  verdict: "fora-de-contexto",
  quick:
    "Fora de contexto. O deslocamento de militares dos EUA noticiado em outubro tinha como destino o Panamá, com exercícios na região, e foi divulgado antes do 2º turno. Não há registro de que Donald Trump tenha mandado tropas ao Brasil após a eleição de Lula.",
  claim: {
    text: "Donald Trump teria mandado soldados americanos ao Brasil depois da eleição de Lula, apresentada na publicação como fraudulenta, com alerta de que algo grave poderia acontecer a qualquer momento.",
    origin:
      "Segundo o Boatos.org, o texto circula em redes sociais com uma imagem em formato de registro jornalístico, sem data nem comunicado oficial; a checagem saiu em 29/11/2026.",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-11-30",
  checkedAt: "2026-11-30T09:26:00-03:00",
  updated: "2026-11-30",
  topic: "Eleições 2026",
  points: [
    {
      status: "verdade",
      text: "Em outubro de 2026, veículos dos Estados Unidos noticiaram o envio de centenas de militares da 10ª Divisão de Montanha para o Panamá, além de um grupo de comando para Miami.",
    },
    {
      status: "falso",
      text: "As notícias não apontam o Brasil como destino nem citam a eleição brasileira. Elas saíram antes de 25/10, data do 2º turno, e por isso não poderiam ser resposta ao resultado.",
    },
    {
      status: "atencao",
      text: "Os números variam: a WWNY fala em cerca de 600 soldados, e o Task & Purpose, em cerca de 500, além de aproximadamente 100 militares de comando.",
    },
    {
      status: "atencao",
      text: "A publicação alega fraude eleitoral sem apresentar documento que a demonstre, segundo o Boatos.org.",
    },
  ],
  sources: [
    {
      label: "10th Mountain Division takes on Jungle Operations Training Course - Panama",
      publisher: "Exército dos Estados Unidos",
      url: "https://www.army.mil/article-amp/296479/from_the_mountains_to_the_jungle_the_10th_mountain_division_li_takes_on_the_jungle_operations_training_course_panama",
      kind: "primaria",
      note: "Relata uma companhia da divisão em curso de selva na base Cristóbal Colón, no Panamá, iniciado em 14/10. Não menciona Brasil nem eleições e não diz se é o mesmo contingente anunciado.",
      published: "2026-10-30",
    },
    {
      label: "É falso que Donald Trump tenha enviado soldados americanos ao Brasil após a eleição de Lula",
      publisher: "Boatos.org",
      url: "https://www.boatos.org/politica/donald-trump-enviou-soldados-dos-estados-unidos-ao-brasil-apos-a-eleicao-de-lula.html",
      kind: "agencia",
      note: "Não encontrou registro de ordem de envio ao Brasil e avalia que a publicação altera o destino de uma notícia real sobre militares na América Latina.",
      published: "2026-11-29",
    },
    {
      label: "10th Mountain Div. deployment to Latin America not Fort Drum soldiers",
      publisher: "WWNY",
      url: "https://www.wwnytv.com/2026/10/15/drum-soldiers-fight-drug-trafficking/",
      kind: "imprensa",
      note: "Informa cerca de 600 soldados rumo ao Panamá para treinamento de selva e depois exercícios com forças da Colômbia e de Honduras, com confirmação do Pentágono sobre o Panamá.",
      published: "2026-10-15",
    },
    {
      label: "Hundreds of 10th Mountain Division soldiers deploying to Latin America",
      publisher: "Task & Purpose",
      url: "https://taskandpurpose.com/news/army-10th-mountain-division-latin-america/",
      kind: "imprensa",
      note: "Informa cerca de 500 soldados para a área do Comando Sul, com treinamento no Panamá, e um grupo de comando para Miami.",
      published: "2026-10-16",
    },
  ],
  timeline: [
    { date: "2026-10-14", text: "Começa o curso de selva no Panamá relatado pelo Exército dos EUA; o Boatos.org data desse dia a notícia sobre o envio de militares." },
    { date: "2026-10-15", text: "A WWNY noticia o destacamento de militares da 10ª Divisão de Montanha para a América Latina." },
    { date: "2026-10-25", text: "O Brasil vota no 2º turno da eleição presidencial." },
    { date: "2026-10-30", text: "O Exército dos EUA publica o relato do treinamento no Panamá." },
    { date: "2026-11-29", text: "O Boatos.org publica a checagem da mensagem sobre envio de tropas ao Brasil." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>O <a href="https://www.boatos.org/politica/donald-trump-enviou-soldados-dos-estados-unidos-ao-brasil-apos-a-eleicao-de-lula.html" target="_blank" rel="noopener noreferrer nofollow">Boatos.org</a> não encontrou registro de que Donald Trump tenha determinado o envio de soldados ao Brasil depois da eleição. O site avalia que o principal indício usado é uma notícia de outubro sobre militares americanos mandados para a América Latina, apresentada com outro destino.</p>
    <p>A emissora <a href="https://www.wwnytv.com/2026/10/15/drum-soldiers-fight-drug-trafficking/" target="_blank" rel="noopener noreferrer nofollow">WWNY</a> informou em 15 de outubro que cerca de 600 soldados da 3ª Brigada da divisão seguiriam para treinamento de selva no Panamá e, depois, para exercícios com forças da Colômbia e de Honduras. O <a href="https://taskandpurpose.com/news/army-10th-mountain-division-latin-america/" target="_blank" rel="noopener noreferrer nofollow">Task &amp; Purpose</a> falou, no dia seguinte, em cerca de 500. Nenhum dos dois cita o Brasil como destino.</p>
    <p>O <a href="https://www.army.mil/article-amp/296479/from_the_mountains_to_the_jungle_the_10th_mountain_division_li_takes_on_the_jungle_operations_training_course_panama" target="_blank" rel="noopener noreferrer nofollow">Exército dos Estados Unidos</a> publicou em 30 de outubro um relato sobre integrantes da mesma divisão em um curso na base aeronaval Cristóbal Colón, no Panamá. O texto não trata do Brasil nem de eleições.</p>

    <h2>A ordem das datas</h2>
    <p>O anúncio do deslocamento é anterior ao 2º turno de 25 de outubro. Uma movimentação divulgada antes da votação não pode ser reação ao resultado, como sugere a mensagem.</p>
    <p>Outra publicação sobre o governo americano e a eleição brasileira já foi verificada aqui: <a href="/checagem/trump-nao-confirmou-fraude-urnas-opiniao-sem-provas">Trump levantou suspeita, mas não confirmou fraude nas urnas</a>.</p>

    <h2>Por que o veredito é Fora de contexto</h2>
    <p>Houve notícia real de militares americanos enviados à região. A mensagem troca o destino e liga o episódio a um resultado eleitoral que veio depois. Pela ausência de qualquer registro de tropas mandadas ao Brasil nas fontes abertas, a alegação central não se confirma. Veja mais em <a href="/checagem">checagens</a>.</p>
  `,
};
