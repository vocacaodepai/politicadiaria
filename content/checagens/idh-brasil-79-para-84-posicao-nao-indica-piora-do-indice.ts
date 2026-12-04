import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "idh-brasil-79-para-84-posicao-nao-indica-piora-do-indice",
  title: "Post engana ao usar ranking do IDH para dizer que o Brasil piorou desde 2013",
  summary:
    "Posição no ranking mudou entre edições, mas o IDH brasileiro publicado passou de 0,744, em 2013, a 0,798 no dado mais recente, em que o país é o 83º.",
  author: "Equipe Política Diária",
  verdict: "enganoso",
  quick:
    "Enganoso. O Brasil apareceu em 79º no dado de 2013 e em 84º numa edição recente, mas o índice divulgado subiu. O relatório lançado em 1º/12/2026 coloca o país em 83º entre 193, com IDH de 0,798, duas posições acima do ano anterior.",
  claim: {
    text: "O Brasil teria piorado no índice de desenvolvimento humano da ONU entre 2013 e 2026, ao cair da 79ª para a 84ª posição.",
    origin:
      "Publicação no Instagram com ilustração política e quase 20 mil comentários, segundo o Estadão Verifica em texto reproduzido pelo Terra. A data da primeira publicação não é informada.",
    attribution: "Publicação no Instagram, segundo o Estadão Verifica",
  },
  date: "2026-12-04",
  checkedAt: "2026-12-04T09:25:00-03:00",
  updated: "2026-12-04",
  topic: "Economia",
  points: [
    {
      status: "verdade",
      text: "No relatório divulgado em 2014, com dados de 2013, o Brasil ficou em 79º lugar entre 187 países, com IDH de 0,744, segundo a Agência Brasil.",
    },
    {
      status: "verdade",
      text: "O país já apareceu em 84º, com IDH de 0,786, segundo o Estadão Verifica. Em número de posição, o 83º lugar atual também está abaixo do 79º publicado em 2014.",
    },
    {
      status: "falso",
      text: "Isso não sustenta que o desenvolvimento humano do país piorou: o IDH publicado é de 0,798 no relatório de 2026, acima do 0,744 divulgado para 2013.",
    },
    {
      status: "atencao",
      text: "O dado mais recente não é o 84º lugar. O relatório de 2026 põe o Brasil em 83º entre 193 países, com alta em relação ao ano anterior, de 85º para 83º.",
    },
    {
      status: "atencao",
      text: "Relatórios de anos diferentes têm número de países diferente e podem rever dados antigos. A comparação direta entre 0,744 e 0,798 mostra os números publicados em cada época, e não uma série recalculada.",
    },
  ],
  sources: [
    {
      label: "ONU: Brasil sobe duas posições no ranking do IDH",
      publisher: "Agência Brasil",
      url: "https://agenciabrasil.ebc.com.br/internacional/noticia/2026-12/brasil-sobe-duas-posicoes-no-ranking-do-idh",
      kind: "imprensa",
      note: "Informa 83º lugar entre 193 países, IDH de 0,798, alta de 0,002 sobre o ano anterior e série de 0,654 em 1990 até o valor atual.",
      published: "2026-12-01",
    },
    {
      label: "IDH: Brasil fica na 83ª posição do ranking mundial de desenvolvimento",
      publisher: "CNN Brasil",
      url: "https://www.cnnbrasil.com.br/internacional/brasil-fica-na-83a-posicao-no-ranking-mundial-de-desenvolvimento/",
      kind: "imprensa",
      note: "Confirma o 83º lugar com 0,798 e registra o ano anterior em 85º, com 0,796.",
      published: "2026-12-01",
    },
    {
      label: "Brasil sobe uma posição em ranking de desenvolvimento humano e ocupa 79º lugar",
      publisher: "Agência Brasil",
      url: "https://agenciabrasil.ebc.com.br/geral/noticia/2014-07/brasil-sobe-uma-posicao-em-ranking-de-desenvolvimento",
      kind: "imprensa",
      note: "Registro de 2014 sobre os dados de 2013: 79º lugar entre 187 países e IDH de 0,744.",
      published: "2014-07-24",
    },
    {
      label: "Brasil teve melhora, e não piora, no índice de desenvolvimento humano da ONU",
      publisher: "Terra (texto do Estadão Verifica)",
      url: "https://www.terra.com.br/noticias/brasil/politica/brasil-teve-melhora-e-nao-piora-no-indice-de-desenvolvimento-humano-da-onu,f56f3e11c7cd0c521373ee9da9c315bd5n64wh4v.html",
      kind: "agencia",
      note: "Descreve a publicação no Instagram, confirma as posições citadas e o IDH de 0,786 do 84º lugar e conclui que falta contexto.",
      published: "2026-12-04",
    },
  ],
  timeline: [
    { date: "2014-07-24", text: "Relatório com dados de 2013 coloca o Brasil em 79º entre 187 países, com IDH de 0,744, segundo a Agência Brasil." },
    { date: "2026-12-01", text: "Relatório de 2026 coloca o Brasil em 83º entre 193 países, com IDH de 0,798." },
    { date: "2026-12-04", text: "Texto do Estadão Verifica sobre a publicação no Instagram é reproduzido pelo Terra." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>Uma publicação no Instagram afirma que o Brasil piorou entre 2013 e 2026 porque saiu da 79ª para a 84ª posição no ranking de desenvolvimento humano da ONU. Segundo o <a href="https://www.terra.com.br/noticias/brasil/politica/brasil-teve-melhora-e-nao-piora-no-indice-de-desenvolvimento-humano-da-onu,f56f3e11c7cd0c521373ee9da9c315bd5n64wh4v.html" target="_blank" rel="noopener noreferrer nofollow">Estadão Verifica, em texto publicado pelo Terra</a>, as posições citadas existiram, mas o índice do país melhorou.</p>
    <p>Em 2014, a <a href="https://agenciabrasil.ebc.com.br/geral/noticia/2014-07/brasil-sobe-uma-posicao-em-ranking-de-desenvolvimento" target="_blank" rel="noopener noreferrer nofollow">Agência Brasil</a> noticiou o 79º lugar entre 187 países, com IDH de 0,744 referente a 2013.</p>
    <p>No relatório lançado em 1º de dezembro de 2026, o país aparece em 83º entre 193, com 0,798, segundo a <a href="https://agenciabrasil.ebc.com.br/internacional/noticia/2026-12/brasil-sobe-duas-posicoes-no-ranking-do-idh" target="_blank" rel="noopener noreferrer nofollow">Agência Brasil</a>. A <a href="https://www.cnnbrasil.com.br/internacional/brasil-fica-na-83a-posicao-no-ranking-mundial-de-desenvolvimento/" target="_blank" rel="noopener noreferrer nofollow">CNN Brasil</a> registra que, no ano anterior, a posição era a 85ª, com 0,796. Os detalhes estão na <a href="/noticias/idh-2025-brasil-83-posicao-pnud">notícia sobre o relatório</a>.</p>

    <h2>Posição e índice medem coisas diferentes</h2>
    <p>O IDH vai de 0 a 1 e resume saúde, educação e renda. A posição no ranking depende também do desempenho dos outros países e de quantos entram na lista. Um país pode melhorar o próprio índice e ficar mais abaixo na classificação se outros avançarem mais.</p>
    <p>Por isso, a queda de posições não demonstra piora das condições medidas. Também é preciso cautela no sentido oposto: edições antigas podem ter dados revistos depois, então 0,744 e 0,798 são os valores divulgados em cada época.</p>

    <h2>Por que o veredito é Enganoso</h2>
    <p>Os lugares no ranking têm base em dados publicados, e o Brasil de fato está numa posição numericamente inferior à anunciada em 2014. A conclusão de que o desenvolvimento humano piorou, porém, não se sustenta nos valores do índice, e o dado atual mostra alta de duas posições em um ano.</p>
    <p>O mesmo cuidado com comparações de ranking aparece na <a href="/checagem/pisa-2000-2025-ranking-brasil-comparacao-enganosa">checagem sobre o Brasil no Pisa</a>. Outras verificações estão em <a href="/checagem">Checagem</a>.</p>
  `,
};
