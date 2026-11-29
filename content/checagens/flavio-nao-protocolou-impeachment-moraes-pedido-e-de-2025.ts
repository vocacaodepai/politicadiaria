import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "flavio-nao-protocolou-impeachment-moraes-pedido-e-de-2025",
  title: "É falso que Flávio tenha protocolado agora impeachment de Moraes; pedido é de 2025",
  summary:
    "O Senado registra petição contra Moraes com a assinatura de Flávio Bolsonaro em agosto de 2025. A lista de 2026 não traz pedido de autoria do senador.",
  author: "Equipe Política Diária",
  verdict: "falso",
  quick:
    "Falso. Flávio Bolsonaro é um dos autores de uma petição contra Alexandre de Moraes datada de 11/08/2025. Em consulta de 29/11, nenhuma das petições de 2026 listadas pelo Senado tinha o senador como autor. A sanção dos EUA contra o ministro é de julho de 2025 e foi retirada em dezembro daquele ano.",
  claim: {
    text: "Flávio Bolsonaro teria protocolado o impeachment de Moraes após uma sanção de Trump e publicado um vídeo que teria alcançado 6 milhões de visualizações em uma hora.",
    origin:
      "Segundo o Aos Fatos, uma imagem com a alegação, em tom de acontecimento recente, somava ao menos 1.500 compartilhamentos no Facebook até a tarde de 25/11.",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-11-29",
  checkedAt: "2026-11-29T09:23:00-03:00",
  updated: "2026-11-29",
  topic: "Justiça",
  points: [
    {
      status: "verdade",
      text: "O Senado registra a PET 14/2025, de 11/08/2025, contra Alexandre de Moraes, assinada por Flávio Bolsonaro (PL-RJ) e outros quatro senadores.",
    },
    {
      status: "falso",
      text: "Não há pedido novo do senador na lista do Senado. Na consulta de 29/11 aos dados abertos, nenhuma petição de 2026 tinha Flávio Bolsonaro entre os autores. A mais recente que cita Moraes na ementa, de 22/10, foi apresentada por um cidadão.",
    },
    {
      status: "falso",
      text: "A sanção citada não é recente. Os EUA aplicaram a Lei Magnitsky a Moraes em julho de 2025 e retiraram o nome dele da lista de sancionados em 12/12/2025.",
    },
    {
      status: "atencao",
      text: "As fontes abertas não confirmam o número de 6 milhões de visualizações em uma hora atribuído a um vídeo.",
    },
  ],
  sources: [
    {
      label: "PET 14/2025: representação contra o ministro Alexandre de Moraes",
      publisher: "Senado Federal",
      url: "https://www25.senado.leg.br/web/atividade/materias/-/materia/169787",
      kind: "primaria",
      note: "Datada de 11/08/2025, com Flávio Bolsonaro e outros quatro senadores como autores. A página mostrava a petição aguardando despacho.",
      published: "2025-08-11",
    },
    {
      label: "Petições de 2026: lista dos dados abertos",
      publisher: "Senado Federal",
      url: "https://legis.senado.leg.br/dadosabertos/processo?sigla=PET&ano=2026",
      kind: "primaria",
      note: "Consultada em 29/11, com 61 registros. Nenhum tem Flávio Bolsonaro como autor, e 28 citam Moraes na ementa. O Aos Fatos informa 29 pedidos contra o ministro no ano, pela busca do portal.",
    },
    {
      label: "PET 59/2026: representação contra o ministro Alexandre de Moraes",
      publisher: "Senado Federal",
      url: "https://www25.senado.leg.br/web/atividade/materias/-/materia/176046",
      kind: "primaria",
      note: "Apresentada em 22/10/2026 por um cidadão, não por parlamentar.",
      published: "2026-10-22",
    },
    {
      label: "Global Magnitsky Designations Removals",
      publisher: "OFAC, Departamento do Tesouro dos EUA",
      url: "https://ofac.treasury.gov/recent-actions/20251212",
      kind: "primaria",
      note: "Registra a retirada de Alexandre de Moraes, Viviane Barci de Moraes e do instituto Lex da lista de sancionados. A página não apresenta justificativa.",
      published: "2025-12-12",
    },
    {
      label: "Entenda a Lei Magnitsky aplicada pelos EUA contra Alexandre de Moraes",
      publisher: "Agência Brasil",
      url: "https://agenciabrasil.ebc.com.br/internacional/noticia/2025-07/entenda-lei-magnitsky-aplicada-pelos-eua-contra-alexandre-de-moraes",
      kind: "imprensa",
      note: "Registra a aplicação da sanção ao ministro em 30/07/2025.",
      published: "2025-07-30",
    },
    {
      label: "Flávio Bolsonaro pediu impeachment de Moraes em 2025, não recentemente",
      publisher: "Aos Fatos",
      url: "https://www.aosfatos.org/noticias/flavio-bolsonaro-impeachment-moraes/",
      kind: "agencia",
      note: "Classifica a alegação como falsa e informa não haver registro público de nova decisão de Trump sobre o ministro.",
      published: "2026-11-25",
    },
  ],
  timeline: [
    { date: "2025-07-30", text: "Os EUA aplicam a Lei Magnitsky a Alexandre de Moraes." },
    { date: "2025-08-11", text: "Flávio Bolsonaro e outros quatro senadores assinam a PET 14/2025 contra o ministro." },
    { date: "2025-12-12", text: "O Tesouro dos EUA retira Moraes da lista de sancionados." },
    { date: "2026-10-22", text: "Um cidadão apresenta a PET 59/2026, a mais recente do ano a citar Moraes na ementa." },
    { date: "2026-11-25", text: "O Aos Fatos publica a checagem sobre a alegação." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>O pedido existe, mas é antigo. A <a href="https://www25.senado.leg.br/web/atividade/materias/-/materia/169787" target="_blank" rel="noopener noreferrer nofollow">PET 14/2025</a> tem data de 11 de agosto de 2025 e traz como autores <a href="/congresso/senadores/flavio-bolsonaro-5894">Flávio Bolsonaro</a>, Ivete da Silveira, Dr. Hiran, Esperidião Amin e Plínio Valério. Na consulta, a página mostrava o documento aguardando despacho.</p>
    <p>Na <a href="https://legis.senado.leg.br/dadosabertos/processo?sigla=PET&ano=2026" target="_blank" rel="noopener noreferrer nofollow">lista de petições de 2026</a>, consultada em 29 de novembro, o nome do senador não aparece como autor de nenhum registro. Há 28 petições que citam Moraes na ementa. O <a href="https://www.aosfatos.org/noticias/flavio-bolsonaro-impeachment-moraes/" target="_blank" rel="noopener noreferrer nofollow">Aos Fatos</a> contou 29 pedidos contra o ministro na busca do portal, também sem nenhum do senador.</p>
    <p>A mais recente das petições que citam o ministro na ementa é a <a href="https://www25.senado.leg.br/web/atividade/materias/-/materia/176046" target="_blank" rel="noopener noreferrer nofollow">PET 59/2026</a>, de 22 de outubro, apresentada por um cidadão, e não por parlamentar. Nesse registro e na lista do ano, não há petição que sustente a ideia de um protocolo recente do senador.</p>

    <h2>A sanção também é de outro momento</h2>
    <p>A <a href="https://agenciabrasil.ebc.com.br/internacional/noticia/2025-07/entenda-lei-magnitsky-aplicada-pelos-eua-contra-alexandre-de-moraes" target="_blank" rel="noopener noreferrer nofollow">Agência Brasil</a> registrou a aplicação da Lei Magnitsky a Moraes em 30 de julho de 2025, dias antes da data da petição. Em 12 de dezembro daquele ano, o <a href="https://ofac.treasury.gov/recent-actions/20251212" target="_blank" rel="noopener noreferrer nofollow">órgão do Tesouro americano responsável por sanções</a> retirou o nome do ministro da lista. O Aos Fatos informa não ter encontrado registro público de nova decisão de Trump sobre ele.</p>

    <h2>Por que o veredito é Falso</h2>
    <p>A publicação apresenta como novidade um pedido ligado a uma sanção recente. O registro oficial com a assinatura do senador é de 2025, e a lista de 2026 não mostra outro de autoria dele. O número de visualizações citado na imagem não foi confirmado.</p>
    <p>Outro conteúdo que usava um ato do governo americano em disputa política foi tratado no caso do <a href="/checagem/documento-usaid-2022-nao-isenta-bolsonaro-golpe">documento da USAID de 2022</a>. Veja mais em <a href="/checagem">checagens</a>.</p>
  `,
};
