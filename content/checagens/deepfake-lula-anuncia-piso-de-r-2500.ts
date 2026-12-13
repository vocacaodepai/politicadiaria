import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "deepfake-lula-anuncia-piso-de-r-2500",
  title: "É falso que Lula anunciou salário mínimo de R$ 2.500 em 2027",
  summary:
    "Vídeo no TikTok é um deepfake, segundo o Aos Fatos. O Orçamento de 2027 foi enviado ao Congresso com salário mínimo de R$ 1.741, e não de R$ 2.500.",
  author: "Equipe Política Diária",
  verdict: "falso",
  quick:
    "Falso. O vídeo em que Lula promete salário mínimo de R$ 2.500 foi gerado com inteligência artificial, segundo o Aos Fatos. A proposta de Orçamento de 2027 previu R$ 1.741. O valor será ajustado pela inflação de novembro, já divulgada, e ainda depende de decreto.",
  claim: {
    text: "Lula teria avisado que o salário mínimo vai subir para R$ 2.500 em 2027.",
    origin:
      "Segundo o Aos Fatos, o vídeo circulou no TikTok e somava ao menos 90 mil visualizações na tarde de 11 de dezembro.",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-12-13",
  checkedAt: "2026-12-13T09:25:00-03:00",
  updated: "2026-12-13",
  topic: "Economia",
  points: [
    {
      status: "verdade",
      text: "O projeto de Orçamento de 2027 previu salário mínimo de R$ 1.741. O piso atual é de R$ 1.621.",
    },
    {
      status: "falso",
      text: "Não há proposta de R$ 2.500 nas fontes consultadas, e o vídeo foi adulterado com inteligência artificial, segundo o Aos Fatos.",
    },
    {
      status: "atencao",
      text: "O valor de 2027 ainda precisa de decreto. A inflação de novembro pelo INPC, usada no cálculo, saiu em 11 de dezembro e acumula 4,89% em 12 meses.",
    },
  ],
  sources: [
    {
      label: "Orçamento de 2027 tem salário mínimo de R$ 1.741 e redução de despesas com pessoal",
      publisher: "Agência Câmara",
      url: "https://www.camara.leg.br/noticias/1301496-orcamento-de-2027-tem-salario-minimo-de-r-1-741-e-reducao-de-despesas-com-pessoal",
      kind: "primaria",
      note: "Informa a previsão de R$ 1.741 no PLN 24/26, alta de 7,4%, a ser revista. A Câmara cita o IPCA de novembro; a Agência Brasil e o Aos Fatos citam o INPC.",
      published: "2026-08-31",
    },
    {
      label: "INPC: inflação que corrige salários acumula 4,89% em 12 meses",
      publisher: "Agência Brasil",
      url: "https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/inpc-inflacao-que-corrige-salarios-acumula-489-em-12-meses",
      kind: "imprensa",
      note: "Traz o INPC de novembro, com 4,89% em 12 meses, e diz que o dado entra no cálculo do salário mínimo, hoje em R$ 1.621.",
      published: "2026-12-11",
    },
    {
      label: "É falso que Lula anunciou salário mínimo de R$ 2.500 para 2027",
      publisher: "Aos Fatos",
      url: "https://www.aosfatos.org/noticias/lula-salario-minimo-2027/",
      kind: "agencia",
      note: "Identifica o deepfake, o vídeo original de 14 de outubro e registra que o decreto é esperado até o fim do mês.",
      published: "2026-12-11",
    },
  ],
  timeline: [
    { date: "2026-08-31", text: "O governo envia o projeto de Orçamento de 2027 com salário mínimo de R$ 1.741." },
    { date: "2026-10-14", text: "Lula publica no Instagram o vídeo que seria depois adulterado, segundo o Aos Fatos." },
    { date: "2026-12-11", text: "Sai o INPC de novembro, e o Aos Fatos publica a checagem do deepfake." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>O número que está na proposta de Orçamento é bem menor. Quando o governo enviou o projeto, em agosto, a previsão era de um salário mínimo de <a href="https://www.camara.leg.br/noticias/1301496-orcamento-de-2027-tem-salario-minimo-de-r-1-741-e-reducao-de-despesas-com-pessoal" target="_blank" rel="noopener noreferrer nofollow">R$ 1.741, segundo a Agência Câmara</a>. Hoje o piso é de R$ 1.621.</p>
    <p>A conta ainda vai ser atualizada. O <a href="https://agenciabrasil.ebc.com.br/economia/noticia/2026-12/inpc-inflacao-que-corrige-salarios-acumula-489-em-12-meses" target="_blank" rel="noopener noreferrer nofollow">INPC de novembro</a>, divulgado em 11 de dezembro, levou o acumulado em 12 meses a 4,89%. Segundo o <a href="https://www.aosfatos.org/noticias/lula-salario-minimo-2027/" target="_blank" rel="noopener noreferrer nofollow">Aos Fatos</a>, o reajuste soma esse índice ao crescimento do PIB, o que leva o piso a R$ 1.743. O decreto é esperado até o fim do mês.</p>

    <h2>Como o vídeo foi montado</h2>
    <p>O Aos Fatos localizou a gravação original, publicada no Instagram de Lula em 14 de outubro. A versão falsa aproveita a roupa, o microfone e os gestos, mas troca o áudio e o fundo. A checagem aponta movimentos estranhos da boca e do maxilar e pausas fora de lugar.</p>

    <h2>Por que o veredito é Falso</h2>
    <p>O presidente não disse o que o vídeo mostra, e o valor anunciado não aparece em nenhum documento consultado. Antes de repassar promessa de reajuste, procure o decreto no Diário Oficial. Acompanhe também o <a href="/noticias/congresso-calendario-orcamento-2027-ldo-loa-17-dezembro">calendário do Orçamento de 2027</a> e outras <a href="/checagem">checagens</a>.</p>
  `,
};
