import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "pl-mercados-digitais-censura-governo-texto-trata-de-concorrencia",
  title: "Post engana ao dizer que PL dos mercados digitais permite censura do governo",
  summary:
    "Substitutivo de 23/11 ao PL 4.675/2025 trata de concorrência, dá as decisões ao Cade e veda obrigações que violem a liberdade de expressão do usuário.",
  author: "Equipe Política Diária",
  verdict: "enganoso",
  quick:
    "Enganoso. O PL 4.675/2025 amplia o poder do Cade sobre grandes empresas digitais, em matéria de concorrência. O parecer de 23/11 veda obrigações que violem a liberdade de expressão do usuário, inclusive de moderação de conteúdo, e não entrega ao governo o controle do que aparece nas redes.",
  claim: {
    text: "O PL 4.675/2025, dos mercados digitais, abriria caminho para o governo censurar as redes sociais e decidir o que deixa de aparecer no celular e no feed dos usuários.",
    origin:
      "Segundo o Aos Fatos, a acusação circulou em publicações no Instagram feitas por parlamentares e influenciadores, às vésperas da votação prevista na Câmara em novembro de 2026.",
    attribution: "Publicações de parlamentares e influenciadores em redes sociais, segundo o Aos Fatos",
  },
  date: "2026-11-30",
  checkedAt: "2026-11-30T09:24:00-03:00",
  updated: "2026-11-30",
  topic: "Congresso",
  points: [
    {
      status: "verdade",
      text: "O projeto dá ao Cade poder novo: designar grupos de relevância sistêmica em mercados digitais, impor a eles obrigações especiais e punir o descumprimento. Também cria uma superintendência própria no órgão, com titular nomeado pelo presidente da República após aprovação do Senado.",
    },
    {
      status: "falso",
      text: "O substitutivo de 23/11 não prevê que o governo escolha, retire ou bloqueie publicações. O art. 47-H diz que o Cade não poderá impor obrigações que violem a liberdade de expressão do usuário, inclusive obrigações relativas a moderação de conteúdo.",
    },
    {
      status: "atencao",
      text: "O mesmo artigo ressalva que a vedação não alcança as competências concorrenciais do Cade. Entre as obrigações possíveis estão divulgar critérios de ranqueamento de ofertas e de buscas e não favorecer produtos próprios.",
    },
    {
      status: "atencao",
      text: "O texto ainda não foi aprovado. Na tramitação consultada em 30/11, o último ato é o parecer de 23/11, e o conteúdo pode mudar no plenário da Câmara ou no Senado.",
    },
  ],
  sources: [
    {
      label: "Parecer Preliminar de Plenário n. 2 e substitutivo ao PL 4.675/2025",
      publisher: "Câmara dos Deputados",
      url: "https://www.camara.leg.br/proposicoesWeb/prop_mostrarintegra?codteor=3203658",
      kind: "primaria",
      note: "Texto do deputado Aliel Machado. Traz os critérios de designação (art. 47-C), as obrigações (art. 47-E) e a vedação ligada à liberdade de expressão, com a ressalva concorrencial (art. 47-H).",
      published: "2026-11-23",
    },
    {
      label: "Parecer Preliminar de Plenário n. 1 ao PL 4.675/2025",
      publisher: "Câmara dos Deputados",
      url: "https://www.camara.leg.br/proposicoesWeb/prop_mostrarintegra?codteor=3159491",
      kind: "primaria",
      note: "Primeira versão do substitutivo. Na comparação feita para esta checagem, não aparecem o art. 47-H nem a expressão liberdade de expressão.",
      published: "2026-07-08",
    },
    {
      label: "Tramitação do PL 4.675/2025 nos Dados Abertos",
      publisher: "Câmara dos Deputados",
      url: "https://dadosabertos.camara.leg.br/api/v2/proposicoes/2562481/tramitacoes",
      kind: "primaria",
      note: "Registra a apresentação pelo Poder Executivo em 18/09/2025, a urgência aprovada em 18/03/2026 e os pareceres de 08/07 e 23/11/2026.",
    },
    {
      label: "Repetindo falsa cartilha de censura, deputados pró-big techs atacam PL dos Mercados Digitais",
      publisher: "Aos Fatos",
      url: "https://www.aosfatos.org/noticias/pl-mercados-digitais-censura/",
      kind: "agencia",
      note: "Reúne as publicações que acusam o projeto de censura e contesta a alegação com base na versão anterior do substitutivo e em especialistas.",
      published: "2026-11-19",
    },
    {
      label: "PL das big techs: Câmara adia votação para 1º de dezembro",
      publisher: "Gazeta Mercantil",
      url: "https://gazetamercantil.com/pl-big-techs-votacao-adiada-dezembro-cade",
      kind: "imprensa",
      note: "Informa que o relator indicou em 24/11 a votação para 1º de dezembro, descreve o art. 47-H e registra críticas à extensão dos poderes do Cade.",
      published: "2026-11-25",
    },
  ],
  timeline: [
    { date: "2025-09-18", text: "O Poder Executivo apresenta o PL 4.675/2025 à Câmara." },
    { date: "2026-07-08", text: "O relator, deputado Aliel Machado, apresenta o primeiro parecer preliminar de plenário." },
    { date: "2026-11-19", text: "O Aos Fatos publica a checagem sobre a acusação de censura." },
    { date: "2026-11-23", text: "O relator apresenta o segundo parecer, com o art. 47-H." },
    { date: "2026-11-24", text: "Segundo a Gazeta Mercantil, o relator indica a votação para 1º de dezembro." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>O <a href="https://www.camara.leg.br/proposicoesWeb/prop_mostrarintegra?codteor=3203658" target="_blank" rel="noopener noreferrer nofollow">substitutivo apresentado em 23 de novembro</a> pelo deputado <a href="/congresso/deputados/aliel-machado-178927">Aliel Machado</a> (PV-PR) altera a Lei de Defesa da Concorrência. O regime vale para grupos com faturamento bruto anual acima de R$ 50 bilhões no mundo ou de R$ 5 bilhões no país e que reúnam ao menos quatro de seis características listadas no art. 47-C.</p>
    <p>Quem decide a designação e as obrigações é o tribunal do Cade, após processo administrativo. As obrigações do art. 47-E incluem transparência sobre termos de uso e preços, transferência gratuita de dados, proibição de venda casada e de favorecimento dos próprios produtos.</p>
    <p>O art. 47-H afirma que a aplicação dessas regras não poderá resultar em obrigações do Cade que violem o direito fundamental à liberdade de expressão do usuário, “inclusive obrigações relativas a moderação de conteúdo, nos termos da Constituição Federal”. O parágrafo único diz que a vedação não alcança o exercício das competências concorrenciais do órgão.</p>
    <p>O <a href="https://www.camara.leg.br/proposicoesWeb/prop_mostrarintegra?codteor=3159491" target="_blank" rel="noopener noreferrer nofollow">parecer de julho</a> não trazia esse artigo. Foi sobre aquela versão que o <a href="https://www.aosfatos.org/noticias/pl-mercados-digitais-censura/" target="_blank" rel="noopener noreferrer nofollow">Aos Fatos</a> concluiu, em 19 de novembro, que a acusação de censura não se sustentava porque o texto tratava de abusos econômicos.</p>

    <h2>O que os críticos discutem</h2>
    <p>Há um debate real sobre o tamanho do poder dado ao Cade. A <a href="https://gazetamercantil.com/pl-big-techs-votacao-adiada-dezembro-cade" target="_blank" rel="noopener noreferrer nofollow">Gazeta Mercantil</a> registra que parlamentares críticos questionam a extensão dessas atribuições e que entidades empresariais e frentes parlamentares contestam a tramitação acelerada. Um pesquisador ouvido pelo Aos Fatos relata a preocupação de que o órgão seja usado para pressionar empresas em período eleitoral, risco que ele não vê no texto.</p>
    <p>Discordar do alcance do projeto é opinião e não é objeto desta checagem. O que se verifica é se o texto dá ao governo poder de censurar publicações, e essa previsão não aparece no substitutivo.</p>

    <h2>Por que o veredito é Enganoso</h2>
    <p>É verdade que o projeto cria obrigações novas para grandes empresas digitais, que podem alcançar a forma como ofertas e resultados de busca são exibidos. A conclusão de que o governo passaria a controlar o que o usuário vê não se apoia no texto, que atribui as decisões ao Cade, com finalidade concorrencial, e inclui uma vedação expressa sobre liberdade de expressão.</p>
    <p>A votação é acompanhada nas notícias sobre o <a href="/noticias/motta-adia-votacao-big-techs-sem-consenso">adiamento do projeto das big techs</a>. Veja outras verificações em <a href="/checagem">checagens</a>.</p>
  `,
};
