import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "ameacas-embaixada-eua-aliados-moraes-sao-de-2025",
  title: "Ameaças da embaixada dos EUA a aliados de Moraes são de 2025",
  summary:
    "Posts tratam como novo o aviso da embaixada dos EUA a aliados de Moraes. A mensagem é de agosto de 2025, e as sanções ao ministro caíram em dezembro daquele ano.",
  author: "Equipe Política Diária",
  verdict: "fora-de-contexto",
  quick:
    "Fora de contexto. A embaixada dos EUA publicou o aviso a aliados de Alexandre de Moraes em 7 de agosto de 2025, quando o ministro estava sancionado pela Lei Magnitsky. As sanções foram retiradas em dezembro de 2025. O Aos Fatos não encontrou novas ameaças da embaixada em 2026.",
  claim: {
    text: "A embaixada dos Estados Unidos teria aumentado agora a pressão sobre o ministro Alexandre de Moraes, do STF, com ameaças a ele e a seus aliados.",
    origin:
      "Segundo o Aos Fatos, as publicações somavam ao menos 100 mil visualizações no Kwai e 6.800 compartilhamentos no Facebook até a tarde de 9 de dezembro.",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-12-10",
  checkedAt: "2026-12-10T09:20:00-03:00",
  updated: "2026-12-10",
  topic: "Justiça",
  points: [
    {
      status: "verdade",
      text: "Em 7 de agosto de 2025, a embaixada publicou que os aliados de Moraes estavam avisados para não apoiar nem facilitar a conduta dele. No dia seguinte, o Itamaraty convocou o representante dos EUA.",
    },
    {
      status: "falso",
      text: "A mensagem não é recente. O Aos Fatos não encontrou novas ameaças publicadas pela embaixada em 2026.",
    },
    {
      status: "atencao",
      text: "As sanções da Lei Magnitsky contra Moraes, que eram o pano de fundo do aviso, foram retiradas em 12 de dezembro de 2025.",
    },
  ],
  sources: [
    {
      label: "Treasury Sanctions Alexandre de Moraes",
      publisher: "Departamento do Tesouro dos EUA",
      url: "https://home.treasury.gov/news/press-releases/sb0211",
      kind: "primaria",
      note: "Registra a inclusão de Moraes na lista de sanções em 30/07/2025.",
      published: "2025-07-30",
    },
    {
      label: "Itamaraty convoca chefe da Embaixada dos EUA após ameaça ao Judiciário",
      publisher: "Agência Brasil",
      url: "https://agenciabrasil.ebc.com.br/internacional/noticia/2025-08/itamaraty-convoca-chefe-da-embaixada-dos-eua-apos-ameaca-ao-judiciario",
      kind: "imprensa",
      note: "Reproduz a mensagem publicada em 7 de agosto de 2025 e relata a convocação do encarregado de negócios, Gabriel Escobar.",
      published: "2025-08-08",
    },
    {
      label: "Embaixada dos EUA volta a criticar Moraes e ameaça aliados do ministro",
      publisher: "SBT News",
      url: "https://sbtnews.sbt.com.br/noticia/mundo/embaixada-dos-eua-volta-a-criticar-moraes-e-ameaca-seus-aliados-estao-avisados",
      kind: "imprensa",
      note: "Registra a publicação da embaixada na rede X em 7 de agosto de 2025.",
      published: "2025-08-07",
    },
    {
      label: "EUA retiram Alexandre de Moraes e esposa de lista da Lei Magnitsky",
      publisher: "Agência Brasil",
      url: "https://agenciabrasil.ebc.com.br/internacional/noticia/2025-12/eua-retiram-alexandre-de-moraes-e-esposa-de-lista-da-lei-magnitsky",
      kind: "imprensa",
      note: "Informa a retirada de Moraes, da esposa dele e do instituto Lex da lista de sancionados.",
      published: "2025-12-12",
    },
    {
      label: "Ameaças da embaixada dos EUA a Moraes são de 2025, não recentes",
      publisher: "Aos Fatos",
      url: "https://www.aosfatos.org/noticias/ameacas-embaixada-eua-moraes-2025/",
      kind: "agencia",
      note: "Situa as declarações entre agosto e setembro de 2025 e informa não ter achado novas ameaças em 2026. Classifica as publicações como falsas.",
      published: "2026-12-09",
    },
  ],
  timeline: [
    { date: "2025-07-30", text: "Os EUA incluem Alexandre de Moraes na lista de sancionados pela Lei Magnitsky." },
    { date: "2025-08-07", text: "A embaixada publica o aviso a aliados do ministro." },
    { date: "2025-08-08", text: "O Itamaraty convoca o encarregado de negócios dos EUA." },
    { date: "2025-12-12", text: "Moraes é retirado da lista de sancionados." },
    { date: "2026-12-09", text: "O Aos Fatos publica a checagem sobre o reaproveitamento das declarações." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>O aviso existiu, em 2025. A <a href="https://agenciabrasil.ebc.com.br/internacional/noticia/2025-08/itamaraty-convoca-chefe-da-embaixada-dos-eua-apos-ameaca-ao-judiciario" target="_blank" rel="noopener noreferrer nofollow">Agência Brasil</a> registrou que, em 7 de agosto daquele ano, a embaixada traduziu um comentário do secretário de diplomacia pública Darren Beattie. O texto dizia: “Os aliados de Moraes no Judiciário e em outras esferas estão avisados para não apoiar nem facilitar a conduta de Moraes.” A mesma publicação foi noticiada pelo <a href="https://sbtnews.sbt.com.br/noticia/mundo/embaixada-dos-eua-volta-a-criticar-moraes-e-ameaca-seus-aliados-estao-avisados" target="_blank" rel="noopener noreferrer nofollow">SBT News</a>.</p>
    <p>O governo brasileiro reagiu no dia seguinte. O Itamaraty convocou o encarregado de negócios dos Estados Unidos, Gabriel Escobar, e tratou as manifestações como ingerência em assuntos internos.</p>
    <p>O contexto era o das sanções. O <a href="https://home.treasury.gov/news/press-releases/sb0211" target="_blank" rel="noopener noreferrer nofollow">Tesouro americano</a> havia incluído Moraes na lista da Lei Magnitsky em 30 de julho de 2025. Em 12 de dezembro, o ministro, a esposa e o instituto Lex <a href="https://agenciabrasil.ebc.com.br/internacional/noticia/2025-12/eua-retiram-alexandre-de-moraes-e-esposa-de-lista-da-lei-magnitsky" target="_blank" rel="noopener noreferrer nofollow">saíram da lista</a>.</p>

    <h2>Por que o veredito é Fora de contexto</h2>
    <p>As declarações são autênticas, mas as publicações as apresentam como se fossem desta semana. O <a href="https://www.aosfatos.org/noticias/ameacas-embaixada-eua-moraes-2025/" target="_blank" rel="noopener noreferrer nofollow">Aos Fatos</a> classificou o conteúdo como falso. Adotamos o selo de fora de contexto porque o material é real e o que está errado é a data.</p>
    <p>Outro boato sobre o mesmo período foi verificado na checagem sobre a <a href="/checagem/moraes-prisao-trump-qualquer-momento-audio-beattie">suposta prisão de Moraes pelo governo Trump</a>.</p>
  `,
};
