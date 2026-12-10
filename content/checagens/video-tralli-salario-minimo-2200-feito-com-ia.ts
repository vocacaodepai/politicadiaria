import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "video-tralli-salario-minimo-2200-feito-com-ia",
  title: "É falso vídeo de Tralli com salário mínimo de R$ 2.200 em 2027",
  summary:
    "Vídeo no TikTok foi gerado por IA, segundo o Aos Fatos. A proposta de Orçamento prevê salário mínimo de R$ 1.741 e o valor final ainda não foi definido.",
  author: "Equipe Política Diária",
  verdict: "falso",
  quick:
    "Falso. Segundo o Aos Fatos, o vídeo em que César Tralli anunciaria o valor foi gerado por inteligência artificial. O projeto de Orçamento de 2027 prevê salário mínimo de R$ 1.741. O número ainda pode ser revisto, e as estimativas publicadas ficam longe de R$ 2.200.",
  claim: {
    text: "O jornalista César Tralli teria noticiado que o salário mínimo será de R$ 2.200 a partir de janeiro de 2027.",
    origin:
      "Segundo o Aos Fatos, o vídeo circulou no TikTok e somava ao menos 290 mil visualizações até a tarde de 9 de dezembro.",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-12-10",
  checkedAt: "2026-12-10T09:20:00-03:00",
  updated: "2026-12-10",
  topic: "Economia",
  points: [
    {
      status: "verdade",
      text: "O projeto de Orçamento de 2027, enviado ao Congresso em 31/08, prevê salário mínimo de R$ 1.741. O piso atual é de R$ 1.621.",
    },
    {
      status: "falso",
      text: "Não há previsão de salário mínimo de R$ 2.200 em 2027, e o vídeo atribuído a Tralli foi gerado por inteligência artificial, segundo o Aos Fatos.",
    },
    {
      status: "atencao",
      text: "O valor final não está definido. Segundo a Exame, a revisão do PIB de 2025 pode levar o piso a R$ 1.744, e o cálculo ainda depende da inflação até novembro.",
    },
  ],
  sources: [
    {
      label: "Executivo envia Orçamento de 2027 ao Congresso com mínimo de R$ 1.741",
      publisher: "Agência Senado",
      url: "https://www12.senado.leg.br/noticias/materias/2026/08/31/executivo-envia-orcamento-de-2027-ao-congresso-com-minimo-de-r-1.741",
      kind: "primaria",
      note: "Informa a previsão de R$ 1.741, alta de cerca de 7,4% sobre os R$ 1.621 atuais.",
      published: "2026-08-31",
    },
    {
      label: "Orçamento de 2027 tem salário mínimo de R$ 1.741 e redução de despesas com pessoal",
      publisher: "Agência Câmara",
      url: "https://www.camara.leg.br/noticias/1301496-orcamento-de-2027-tem-salario-minimo-de-r-1-741-e-reducao-de-despesas-com-pessoal",
      kind: "primaria",
      note: "Identifica o projeto como PLN 24/26 e diz que o aumento será revisto com o índice de novembro. A Câmara cita o IPCA; Exame e Aos Fatos citam o INPC.",
      published: "2026-08-31",
    },
    {
      label: "Orçamento de 2027 prevê salário mínimo de R$ 1.741",
      publisher: "Agência Brasil",
      url: "https://agenciabrasil.ebc.com.br/economia/noticia/2026-08/orcamento-de-2027-preve-salario-minimo-de-r-1741",
      kind: "imprensa",
      note: "Explica que a regra em vigor limita o ganho real do salário mínimo a 2,5% acima da inflação.",
      published: "2026-08-31",
    },
    {
      label: "Salário mínimo em 2027: veja quanto será o aumento e quando entra em vigor",
      publisher: "Exame",
      url: "https://exame.com/brasil/salario-minimo-em-2027-veja-quanto-sera-o-aumento-e-quando-entra-em-vigor/",
      kind: "imprensa",
      note: "Projeta R$ 1.744 após a revisão do PIB de 2025 e informa que o decreto é esperado até o fim de dezembro.",
      published: "2026-12-08",
    },
    {
      label: "Vídeo em que César Tralli noticia salário mínimo de R$ 2.200 é deepfake",
      publisher: "Aos Fatos",
      url: "https://www.aosfatos.org/noticias/cesar-tralli-salario-minimo-deepfake/",
      kind: "agencia",
      note: "Conclui que o vídeo foi gerado por inteligência artificial e aponta entonação uniforme, pausas fora de lugar e poucos movimentos de rosto.",
      published: "2026-12-09",
    },
  ],
  timeline: [
    { date: "2026-08-31", text: "O governo envia ao Congresso o projeto de Orçamento de 2027, com salário mínimo de R$ 1.741." },
    { date: "2026-12-08", text: "A Exame publica projeção de R$ 1.744, ainda dependente da inflação de novembro." },
    { date: "2026-12-09", text: "O Aos Fatos publica a checagem do vídeo com o valor de R$ 2.200." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>O número que está no Congresso é outro. O projeto de Orçamento de 2027 prevê salário mínimo de <a href="https://www12.senado.leg.br/noticias/materias/2026/08/31/executivo-envia-orcamento-de-2027-ao-congresso-com-minimo-de-r-1.741" target="_blank" rel="noopener noreferrer nofollow">R$ 1.741, segundo a Agência Senado</a>. São R$ 120 a mais que os R$ 1.621 de hoje.</p>
    <p>Esse valor é uma estimativa. A <a href="https://www.camara.leg.br/noticias/1301496-orcamento-de-2027-tem-salario-minimo-de-r-1-741-e-reducao-de-despesas-com-pessoal" target="_blank" rel="noopener noreferrer nofollow">Agência Câmara</a> informa que ele será revisto quando sair o índice de inflação de novembro. A <a href="https://exame.com/brasil/salario-minimo-em-2027-veja-quanto-sera-o-aumento-e-quando-entra-em-vigor/" target="_blank" rel="noopener noreferrer nofollow">Exame</a> calcula que o piso pode chegar a R$ 1.744, porque o IBGE revisou o crescimento do PIB de 2025. A expectativa citada pela revista é de um decreto até o fim de dezembro, com o novo valor valendo a partir de 1º de janeiro.</p>
    <p>A regra de reajuste também não comporta um salto desse tamanho. Segundo a <a href="https://agenciabrasil.ebc.com.br/economia/noticia/2026-08/orcamento-de-2027-preve-salario-minimo-de-r-1741" target="_blank" rel="noopener noreferrer nofollow">Agência Brasil</a>, o ganho acima da inflação é limitado a 2,5%.</p>

    <h2>Como o vídeo foi montado</h2>
    <p>O <a href="https://www.aosfatos.org/noticias/cesar-tralli-salario-minimo-deepfake/" target="_blank" rel="noopener noreferrer nofollow">Aos Fatos</a> concluiu que a gravação foi gerada por inteligência artificial. A checagem aponta entonação uniforme, pausas em momentos errados e poucos movimentos de rosto e cabeça. O vídeo termina pedindo que o público aperte os botões da publicação.</p>

    <h2>Por que o veredito é Falso</h2>
    <p>A gravação atribui a um apresentador uma notícia que ele não deu, com um valor que nenhuma das fontes consultadas prevê. Antes de repassar anúncio de reajuste, vale procurar o decreto no Diário Oficial. Acompanhe a tramitação do <a href="/noticias/congresso-calendario-orcamento-2027-ldo-loa-17-dezembro">Orçamento de 2027 no Congresso</a> e veja outras <a href="/checagem">checagens</a>.</p>
  `,
};
