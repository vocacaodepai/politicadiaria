import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "foto-multidao-obelisco-copa-2022-nao-protesto-milei",
  title: "Foto de multidão no Obelisco é da Copa de 2022, não de protesto contra Milei",
  summary:
    "A imagem usada como protesto de 1 milhão contra Milei é de 18/12/2022, quando argentinos comemoravam o título mundial, segundo Lupa e Fast Check.",
  author: "Equipe Política Diária",
  verdict: "fora-de-contexto",
  quick:
    "Fora de contexto. A foto é real, mas mostra a comemoração do título da Copa do Mundo no Obelisco, em Buenos Aires, em 18/12/2022. A Lupa e o Fast Check, do Chile, chegaram a essa origem. A imagem não registra um ato contra o governo de Javier Milei.",
  claim: {
    text: "Uma foto de multidão no Obelisco, em Buenos Aires, mostraria 1 milhão de argentinos nas ruas contra o governo de Javier Milei.",
    origin:
      "A imagem circulou com legenda em português no WhatsApp e no X em novembro de 2026; segundo a Lupa, um post no X com a frase passava de 128 mil compartilhamentos.",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-11-29",
  checkedAt: "2026-11-29T18:24:00-03:00",
  updated: "2026-11-29",
  topic: "Mundo",
  points: [
    {
      status: "verdade",
      text: "A foto é real e mostra uma multidão em volta do Obelisco, em Buenos Aires, em 18/12/2022, dia em que a Argentina venceu a Copa do Mundo do Catar.",
    },
    {
      status: "falso",
      text: "A imagem não retrata um protesto contra o governo Milei. Ela é da comemoração do título, quase quatro anos antes da publicação checada.",
    },
    {
      status: "atencao",
      text: "Houve manifestações contra o governo, como a Marcha Federal Universitária de outubro de 2026, mas a foto não é dela. A Lupa informa que não há estimativa de público para esse ato.",
    },
  ],
  sources: [
    {
      label: "Foto não mostra protesto de 1 milhão de pessoas contra o governo Milei",
      publisher: "Lupa",
      url: "https://www.agencialupa.org/noticias/2026/11/13/foto-nao-mostra-protesto-de-1-milhao-de-pessoas-contra-o-governo-milei/",
      kind: "agencia",
      note: "Classifica como falsa. Atribui a foto original a Emiliano Lasalvia, da AFP, em 18/12/2022. Cita post no X com mais de 128 mil compartilhamentos e data a marcha universitária em 15/10.",
      published: "2026-11-13",
    },
    {
      label: "Esta imagen de una multitud en Argentina no corresponde a protestas contra Milei",
      publisher: "Fast Check (Chile)",
      url: "https://www.fastcheck.cl/2026/11/05/esta-imagen-de-una-multitud-en-argentina-no-corresponde-a-protestas-contra-milei-es-de-las-celebraciones-tras-el-mundial-2022/",
      kind: "agencia",
      note: "Classifica como enganosa a mesma arte e liga a foto a uma publicação da BBC de 18/12/2022. Registrou post com mais de 90 mil visualizações, número diferente do citado pela Lupa, e data a marcha em 16/10.",
      published: "2026-11-05",
    },
  ],
  timeline: [
    { date: "2022-12-18", text: "Argentinos se reúnem no Obelisco para comemorar o título da Copa do Mundo; a foto é desse dia." },
    { date: "2026-11-05", text: "O Fast Check publica a checagem da imagem apresentada como protesto contra Milei." },
    { date: "2026-11-13", text: "A Lupa publica a checagem da mesma alegação em português." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>A <a href="https://www.agencialupa.org/noticias/2026/11/13/foto-nao-mostra-protesto-de-1-milhao-de-pessoas-contra-o-governo-milei/" target="_blank" rel="noopener noreferrer nofollow">Lupa</a> fez busca reversa e localizou a foto original, que atribui a Emiliano Lasalvia, da agência AFP. Segundo a verificação, o registro aéreo é de 18 de dezembro de 2022 e mostra torcedores reunidos no Obelisco para celebrar a conquista da Copa do Mundo sobre a França.</p>
    <p>O <a href="https://www.fastcheck.cl/2026/11/05/esta-imagen-de-una-multitud-en-argentina-no-corresponde-a-protestas-contra-milei-es-de-las-celebraciones-tras-el-mundial-2022/" target="_blank" rel="noopener noreferrer nofollow">Fast Check</a>, do Chile, analisou a mesma arte com texto em português. A busca do veículo chegou a uma imagem publicada pela BBC na mesma data, e a comparação apontou elementos em comum, como as bandeiras próximas ao Obelisco.</p>
    <p>Os dois veículos informam números de alcance diferentes. A Lupa cita um post com mais de 128 mil compartilhamentos; o Fast Check, uma publicação com mais de 90 mil visualizações e 17 mil curtidas.</p>

    <h2>Houve protesto, mas não é o da foto</h2>
    <p>As duas checagens mencionam a Marcha Federal Universitária de outubro como um ato recente contra o governo argentino. A Lupa data a marcha em 15 de outubro e informa que não há estimativa de público; o Fast Check aponta o dia 16. O Fast Check também registra um protesto menor em 2 de novembro, diante de um evento com Milei, sem relação com a multidão da imagem.</p>

    <h2>Por que o veredito é Fora de contexto</h2>
    <p>A fotografia não foi inventada, mas aparece com outra data e outro sentido. Uma festa esportiva de 2022 é apresentada como manifestação política de 2026, e o número de 1 milhão de manifestantes não se apoia nas fontes abertas.</p>
    <p>Outro caso em que imagens antigas de um ato foram apresentadas como atuais é o do <a href="/checagem/video-protesto-contra-lula-interlagos-e-de-2022-nao-do-gp-2026">protesto contra Lula em Interlagos</a>. Veja mais em <a href="/checagem">checagens</a>.</p>
  `,
};
