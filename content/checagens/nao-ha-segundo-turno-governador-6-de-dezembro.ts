import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "nao-ha-segundo-turno-governador-6-de-dezembro",
  title: "É falso que haverá 2º turno para governador em 6 de dezembro",
  summary:
    "Falso comunicado convoca mesários para votação estadual em 6 de dezembro. A data é de eleições suplementares para prefeito em sete cidades.",
  author: "Equipe Política Diária",
  verdict: "falso",
  quick:
    "Falso. Não há 2º turno nem eleição para governador marcados para 6 de dezembro. A data é usada para eleições suplementares de prefeito em sete municípios de São Paulo, Minas Gerais e Maranhão.",
  claim: {
    text: "Haverá segundo turno ou eleição para governador em 6 de dezembro, com convocação de mesários.",
    origin:
      "Falso comunicado que imitava uma convocação oficial, registrado pelo serviço Fato ou Boato, da Justiça Eleitoral, em 5 de novembro, segundo a GazetaWeb.",
    attribution: "Mensagem em formato de comunicado oficial",
  },
  date: "2026-12-04",
  checkedAt: "2026-12-04T18:25:00-03:00",
  updated: "2026-12-04",
  topic: "Eleições 2026",
  points: [
    {
      status: "falso",
      text: "Não há eleição para governador nem 2º turno estadual marcado para 6 de dezembro.",
    },
    {
      status: "verdade",
      text: "Há votação nesse domingo em sete municípios, apenas para repor prefeituras: Conchas e Sarutaiá (SP); Grupiara, Buritis, Francisco Sá e Santo Antônio do Rio Abaixo (MG); e Nova Olinda do Maranhão (MA).",
    },
    {
      status: "atencao",
      text: "Quem recebeu convocação deve conferir a origem nos canais oficiais da Justiça Eleitoral antes de clicar em links ou informar dados pessoais.",
    },
  ],
  sources: [
    {
      label: "Eleitores de sete cidades voltam às urnas em 6 de dezembro",
      publisher: "Agência Brasil",
      url: "https://agenciabrasil.ebc.com.br/radioagencia-nacional/geral/audio/2026-11/eleitores-de-sete-cidades-voltam-urnas-em-6-de-dezembro",
      kind: "imprensa",
      note: "Lista os sete municípios com eleição suplementar e informa que os pleitos de São Miguel do Gostoso (RN) e Deputado Irapuan Pinheiro (CE) foram suspensos.",
      published: "2026-11-24",
    },
    {
      label: "Sete municípios têm eleição suplementar no domingo (6 de dezembro)",
      publisher: "TV Sim Brasil",
      url: "https://tvsimbrasil.com.br/brasil/eleicoes-2026/noticia/2026/11/23/sete-municipios-eleicao-suplementar-domingo-6-dezembro",
      kind: "imprensa",
      note: "Informa que não há 2º turno nem eleição para governador na data, o horário de votação e os motivos das cassações.",
      published: "2026-11-23",
    },
    {
      label: "Vai haver eleição para governador em 6 de dezembro?",
      publisher: "GazetaWeb",
      url: "https://www.gazetaweb.com/noticias/brasil/vai-haver-eleicao-para-governador-em-6-de-dezembro-948079",
      kind: "imprensa",
      note: "Descreve o falso comunicado de convocação de mesários e cita o registro do serviço Fato ou Boato.",
      published: "2026-11-09",
    },
  ],
  timeline: [
    { date: "2026-11-05", text: "O serviço Fato ou Boato registra o falso comunicado, segundo a GazetaWeb." },
    { date: "2026-11-24", text: "A Agência Brasil lista os sete municípios com eleição suplementar em 6 de dezembro." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>Um comunicado em formato de convocação oficial chamava mesários para uma suposta votação estadual em 6 de dezembro. A <a href="https://www.gazetaweb.com/noticias/brasil/vai-haver-eleicao-para-governador-em-6-de-dezembro-948079" target="_blank" rel="noopener noreferrer nofollow">GazetaWeb</a> relata que o serviço Fato ou Boato, da Justiça Eleitoral, apontou o material como falso.</p>
    <p>O que existe na data são eleições suplementares. Segundo a <a href="https://agenciabrasil.ebc.com.br/radioagencia-nacional/geral/audio/2026-11/eleitores-de-sete-cidades-voltam-urnas-em-6-de-dezembro" target="_blank" rel="noopener noreferrer nofollow">Agência Brasil</a>, o TSE convocou pleitos em Conchas e Sarutaiá, em São Paulo; Grupiara, Buritis, Francisco Sá e Santo Antônio do Rio Abaixo, em Minas Gerais; e Nova Olinda do Maranhão.</p>
    <p>A <a href="https://tvsimbrasil.com.br/brasil/eleicoes-2026/noticia/2026/11/23/sete-municipios-eleicao-suplementar-domingo-6-dezembro" target="_blank" rel="noopener noreferrer nofollow">TV Sim Brasil</a> informa que a votação vai das 8h às 17h e que os eleitos cumprem o restante do mandato municipal, até o fim de 2028.</p>

    <h2>Cidades que saíram da lista</h2>
    <p>A Agência Brasil informa que os pleitos de São Miguel do Gostoso (RN) e Deputado Irapuan Pinheiro (CE) foram suspensos. A TV Sim Brasil menciona apenas o caso da cidade potiguar. A reportagem da GazetaWeb, anterior às duas, ainda citava São Miguel do Gostoso entre as cidades com votação prevista.</p>

    <h2>Por que o veredito é Falso</h2>
    <p>A afirmação central, de que haveria 2º turno ou eleição para governador em 6 de dezembro, é contrariada pelas fontes abertas. A votação marcada é municipal, restrita a poucas cidades, e uma convocação para ela não vale para o restante do eleitorado.</p>
    <p>Os resultados da eleição geral estão no painel de <a href="/eleicoes">Eleições 2026</a>, e outras verificações na página de <a href="/checagem">checagens</a>.</p>
  `,
};
