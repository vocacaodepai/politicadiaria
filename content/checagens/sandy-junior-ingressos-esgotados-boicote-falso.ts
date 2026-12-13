import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "sandy-junior-ingressos-esgotados-boicote-falso",
  title: "É falso que boicote esvaziou a venda de shows de Sandy e Junior",
  summary:
    "Posts falam em show vazio por boicote de bolsonaristas. Os ingressos das primeiras datas e das extras no Nubank Parque se esgotaram.",
  author: "Equipe Política Diária",
  verdict: "falso",
  quick:
    "Falso. Os shows de Sandy e Junior no Nubank Parque, em São Paulo, estão esgotados, segundo a TMC e o Aos Fatos. A primeira venda teve centenas de milhares de pessoas na fila virtual.",
  claim: {
    text: "Um boicote de bolsonaristas teria deixado vazio o show de Sandy e Junior, que culparam Bolsonaro em entrevista na Globo.",
    origin: "Posts no Instagram e no Facebook, segundo o Aos Fatos, com ao menos 6 mil curtidas e 600 compartilhamentos até 11 de dezembro.",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-12-13",
  checkedAt: "2026-12-13T18:20:00-03:00",
  updated: "2026-12-13",
  topic: "Política",
  points: [
    {
      status: "verdade",
      text: "Sandy e Junior lamentaram a polarização política em entrevista ao Fantástico exibida em 29 de novembro, segundo o Aos Fatos.",
    },
    {
      status: "falso",
      text: "Não houve show vazio: as apresentações anunciadas são para 2027 e os ingressos no Nubank Parque se esgotaram.",
    },
    {
      status: "atencao",
      text: "Na publicação da TMC, em 9 de dezembro, ainda havia ingressos em alguns setores das datas extras no MorumBIS.",
    },
  ],
  sources: [
    {
      label: "Sandy e Junior esgotam ingressos na Ticketmaster para shows no Nubank Parque",
      publisher: "TMC",
      url: "https://tmc.com.br/entretenimento/sandy-e-junior-esgotam-ingressos-na-ticketmaster/",
      kind: "imprensa",
      note: "Informa que as datas no Nubank Parque se esgotaram e que a primeira venda teve fila de cerca de 355 mil senhas.",
      published: "2026-12-09",
    },
    {
      label: "Não é verdade que boicote bolsonarista afetou a venda de ingressos de Sandy e Junior",
      publisher: "Aos Fatos",
      url: "https://www.aosfatos.org/noticias/boicote-bolsonarista-venda-ingressos-sandy-junior/",
      kind: "agencia",
      note: "Descreve os posts e registra que os seis primeiros shows se esgotaram em cerca de uma hora.",
      published: "2026-12-11",
    },
  ],
  timeline: [
    { date: "2026-11-24", text: "A dupla anuncia os shows previstos para 2027." },
    { date: "2026-12-09", text: "Datas extras no Nubank Parque se esgotam, segundo a TMC." },
    { date: "2026-12-11", text: "O Aos Fatos desmente o boato do boicote." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>A <a href="https://tmc.com.br/entretenimento/sandy-e-junior-esgotam-ingressos-na-ticketmaster/" target="_blank" rel="noopener noreferrer nofollow">TMC</a> informou em 9 de dezembro que as apresentações no Nubank Parque estão esgotadas, incluindo as datas extras de 29 e 31 de julho de 2027. Para as quatro datas extras no MorumBIS, a fila virtual passou de 137 mil pessoas.</p>
    <p>O <a href="https://www.aosfatos.org/noticias/boicote-bolsonarista-venda-ingressos-sandy-junior/" target="_blank" rel="noopener noreferrer nofollow">Aos Fatos</a> mostra que os seis primeiros shows se esgotaram em cerca de uma hora. A agência diz que a fila virtual da venda geral passou de 363 mil pessoas, segundo a Live Nation. A TMC registrou cerca de 355 mil senhas na primeira venda.</p>
    <p>A turnê começou a ser vendida com seis datas em São Paulo e ganhou outras seis depois que as primeiras se esgotaram, segundo as duas publicações. Os ingressos são vendidos pela Ticketmaster e, na publicação da TMC, custavam de R$ 175 a R$ 690. As apresentações estão marcadas para julho a outubro de 2027.</p>

    <h2>Por que o veredito é Falso</h2>
    <p>Os posts falam em show vazio por boicote, mas os shows ainda nem aconteceram e a procura por ingressos foi alta. Os cantores comentaram a polarização política, o que não mostra nenhum efeito sobre a venda. Veja outras <a href="/checagem">checagens</a>.</p>
  `,
};
