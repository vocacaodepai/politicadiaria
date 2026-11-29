import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "video-tumulo-l-inacio-da-silva-nao-e-de-lula",
  title: "É falso que vídeo mostre o túmulo de Lula: lápide é de outra pessoa",
  summary:
    "A sepultura filmada em São Paulo é de Lourdes Inácio da Silva, segundo o Aos Fatos. O presidente está vivo e teve agenda no estado do Rio em 27/11.",
  author: "Equipe Política Diária",
  verdict: "falso",
  quick:
    "Falso. A gravação foi feita no cemitério Gethsêmani, em São Paulo, e a lápide é de Lourdes Inácio da Silva, segundo o Aos Fatos, que foi ao local. Lula nasceu em 27/10/1945, está vivo e tinha compromissos em Niterói e no Rio em 27 de novembro, conforme a agenda oficial.",
  claim: {
    text: "Um vídeo mostraria o túmulo do presidente Lula, identificado por uma lápide com o nome “L. Inácio da Silva”.",
    origin:
      "Segundo o Aos Fatos, a gravação foi publicada no Instagram em 24/11 e passou a circular como se revelasse o túmulo do presidente. Até a tarde de 27/11, as publicações com o conteúdo enganoso somavam ao menos 80 mil curtidas no Instagram e 15 mil compartilhamentos no Facebook.",
    firstSeen: "2026-11-24",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-11-29",
  checkedAt: "2026-11-29T09:23:00-03:00",
  updated: "2026-11-29",
  topic: "Governo federal",
  points: [
    {
      status: "verdade",
      text: "Existe uma sepultura com o sobrenome Inácio da Silva no cemitério Gethsêmani, em São Paulo. É ela que aparece no vídeo, segundo o Aos Fatos.",
    },
    {
      status: "falso",
      text: "O jazigo não é do presidente. O nome conferido no local é Lourdes Inácio da Silva, de uma mulher nascida em 1940. Lula nasceu em 27 de outubro de 1945.",
    },
    {
      status: "falso",
      text: "Lula não está morto. A agenda oficial de 27/11 previa compromissos em Niterói e no Rio de Janeiro, e a Agência Brasil noticiou o encontro dele com estudantes naquele dia.",
    },
  ],
  sources: [
    {
      label: "Agenda do Presidente da República para 27/11/2026",
      publisher: "Presidência da República",
      url: "https://www.gov.br/planalto/pt-br/acompanhe-o-planalto/agenda-do-presidente-da-republica-lula/agenda-do-presidente-da-republica/2026-11-27",
      kind: "primaria",
      note: "Lista a viagem ao Rio de Janeiro, atividades em Niterói pela manhã, uma visita a um hospital universitário na capital à tarde e a volta a Brasília.",
      published: "2026-11-26",
    },
    {
      label: "Biografia do Presidente da República",
      publisher: "Presidência da República",
      url: "https://www.gov.br/planalto/pt-br/conheca-a-presidencia/biografia-do-presidente",
      kind: "primaria",
      note: "Informa que Lula nasceu em 27 de outubro de 1945, em Garanhuns (PE).",
    },
    {
      label: "Em encontro com Lula, estudantes destacam programas de acesso a ensino",
      publisher: "Agência Brasil",
      url: "https://agenciabrasil.ebc.com.br/educacao/noticia/2026-11/em-encontro-com-lula-estudantes-destacam-programas-de-acesso-ensino",
      kind: "imprensa",
      note: "Relata o encontro do presidente com estudantes no Caminho Niemeyer, em Niterói, em 27/11.",
      published: "2026-11-27",
    },
    {
      label: "Vídeo não mostra túmulo do presidente Lula, mas de mulher que morreu em 2022",
      publisher: "Aos Fatos",
      url: "https://www.aosfatos.org/noticias/tumulo-presidente-lula/",
      kind: "agencia",
      note: "Localizou a gravação original, identificou o cemitério e conferiu no local, em 27/11, o nome na lápide. Informa que a administração do cemitério não respondeu.",
      published: "2026-11-27",
    },
  ],
  timeline: [
    { date: "2026-11-24", text: "O vídeo é publicado originalmente no Instagram, segundo o Aos Fatos." },
    { date: "2026-11-27", text: "Lula participa de encontro com estudantes em Niterói." },
    { date: "2026-11-27", text: "O Aos Fatos confere a lápide no cemitério e classifica a alegação como falsa." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>De acordo com o <a href="https://www.aosfatos.org/noticias/tumulo-presidente-lula/" target="_blank" rel="noopener noreferrer nofollow">Aos Fatos</a>, a busca reversa levou à publicação original, de 24 de novembro. O mesmo vídeo mostra a sepultura da apresentadora Hebe Camargo, o que ajudou a identificar o cemitério Gethsêmani, em São Paulo.</p>
    <p>A agência foi ao local em 27 de novembro e conferiu o nome na lápide: Lourdes Inácio da Silva. Segundo a checagem, trata-se de uma mulher nascida em 1940 e morta em 2022. A administração do cemitério não respondeu à agência.</p>
    <p>O <a href="https://www.gov.br/planalto/pt-br/conheca-a-presidencia/biografia-do-presidente" target="_blank" rel="noopener noreferrer nofollow">Planalto</a> informa que Lula nasceu em 27 de outubro de 1945, em Garanhuns (PE). A <a href="https://www.gov.br/planalto/pt-br/acompanhe-o-planalto/agenda-do-presidente-da-republica-lula/agenda-do-presidente-da-republica/2026-11-27" target="_blank" rel="noopener noreferrer nofollow">agenda oficial de 27 de novembro</a> previa a viagem ao Rio, atividades em Niterói e uma visita a um hospital universitário na capital.</p>
    <p>O compromisso com estudantes aconteceu: a <a href="https://agenciabrasil.ebc.com.br/educacao/noticia/2026-11/em-encontro-com-lula-estudantes-destacam-programas-de-acesso-ensino" target="_blank" rel="noopener noreferrer nofollow">Agência Brasil</a> relatou o encontro no Caminho Niemeyer. O que o presidente disse ali está na notícia sobre os <a href="/noticias/lula-ajustes-beneficios-sociais-uff-niteroi">ajustes em benefícios sociais</a>.</p>

    <h2>Por que o veredito é Falso</h2>
    <p>A alegação depende de o jazigo ser do presidente. O nome completo na lápide e a data de nascimento são de outra pessoa, e Lula cumpriu compromisso público depois da publicação do vídeo.</p>
    <p>O Aos Fatos observa que o conteúdo circula em meio a uma nova onda de publicações sobre uma suposta morte do presidente e a substituição dele por um sósia. Outro boato sobre a saúde de Lula foi verificado no caso da <a href="/checagem/lula-nao-foi-internado-filipinas-rouquidao-agenda-mantida">falsa internação nas Filipinas</a>. Veja mais em <a href="/checagem">checagens</a>.</p>
  `,
};
