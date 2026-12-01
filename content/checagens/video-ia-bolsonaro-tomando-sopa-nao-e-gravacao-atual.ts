import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "video-ia-bolsonaro-tomando-sopa-nao-e-gravacao-atual",
  title: "Vídeo de Bolsonaro tomando sopa no hospital foi feito com IA, não é atual",
  summary:
    "Clipe publicado em 27/11 por Carlos Bolsonaro não é registro da internação atual: o próprio autor informou que a peça foi gerada por IA.",
  author: "Equipe Política Diária",
  verdict: "falso",
  quick:
    "Falso. O vídeo em que Jair Bolsonaro aparece comendo não é uma gravação da internação iniciada em 20/11. Carlos Bolsonaro, que o publicou, escreveu no mesmo dia que a peça foi gerada por inteligência artificial a partir de foto de uma internação anterior.",
  claim: {
    text: "Um vídeo mostraria Jair Bolsonaro comendo uma sopa normalmente, com excelente melhora, durante a internação atual no Hospital DF Star, em Brasília.",
    origin:
      "Carlos Bolsonaro publicou o clipe no X em 27/11/2026 e ele foi republicado; segundo o Aos Fatos, os posts somavam ao menos 1 milhão de visualizações no X e 6 mil interações em plataformas da Meta.",
    firstSeen: "2026-11-27",
    attribution: "Publicação de Carlos Bolsonaro e repostagens em redes sociais",
  },
  date: "2026-12-01",
  checkedAt: "2026-12-01T09:25:00-03:00",
  updated: "2026-12-01",
  topic: "Saúde",
  points: [
    {
      status: "verdade",
      text: "Jair Bolsonaro foi internado no Hospital DF Star em 20/11. Segundo o Brasil em Folhas, o boletim de 27/11 registrava melhora clínica e laboratorial, ainda sem previsão de alta.",
    },
    {
      status: "falso",
      text: "O clipe não é uma gravação do ex-presidente na internação atual. Carlos Bolsonaro respondeu à própria postagem informando que se tratava de vídeo gerado por IA, feito a partir de material de internação anterior.",
    },
    {
      status: "atencao",
      text: "Há duas versões sobre o material de partida: Carlos Bolsonaro menciona uma foto; o Aos Fatos aponta uma gravação publicada em 4/5/2025 pela Rádio Itatiaia. As duas remetem a uma internação anterior à de novembro de 2026.",
    },
  ],
  sources: [
    {
      label: "Vídeo de Jair Bolsonaro comendo no hospital foi gerado por IA",
      publisher: "Aos Fatos",
      url: "https://www.aosfatos.org/noticias/jair-bolsonaro-hospital/",
      kind: "agencia",
      note: "Informa a postagem de 27/11, a resposta de Carlos Bolsonaro três horas depois, o alcance e a gravação de maio de 2025 apontada como origem. Registra que ferramentas de detecção de IA não deram resultado.",
      published: "2026-11-30",
    },
    {
      label: "Carlos Bolsonaro usa inteligência artificial em vídeo sobre pai",
      publisher: "Brasil em Folhas",
      url: "https://brasilemfolhas.com.br/2026/11/carlos-bolsonaro-usa-inteligencia-artificial-em-video-sobre-pai/",
      kind: "imprensa",
      note: "Descreve o vídeo de 25 segundos, a admissão de que partiu de imagem de internação anterior e o boletim de 27/11.",
      published: "2026-11-28",
    },
    {
      label: "Carlos Bolsonaro publica vídeo feito com inteligência artificial que simula recuperação do pai",
      publisher: "Estado do Pará Online",
      url: "https://estadodoparaonline.com/carlos-bolsonaro-publica-video-feito-com-inteligencia-artificial-que-simula-recuperacao-do-pai",
      kind: "imprensa",
      note: "Informa que a publicação foi feita no início da noite de 27/11, que o autor mostrou a foto usada e que o ex-presidente seguia na UTI.",
      published: "2026-11-28",
    },
    {
      label: "Jair Bolsonaro tem alta após três semanas internado em Brasília",
      publisher: "Agência Brasil",
      url: "https://agenciabrasil.ebc.com.br/politica/noticia/2025-05/jair-bolsonaro-tem-alta-apos-tres-semanas-internado-em-brasilia",
      kind: "imprensa",
      note: "Confirma a internação anterior no DF Star, com alta em 4/5/2025, data da gravação apontada pelo Aos Fatos.",
      published: "2025-05-04",
    },
  ],
  timeline: [
    { date: "2025-05-04", text: "Bolsonaro recebe alta do DF Star após três semanas internado; o Aos Fatos data desse dia a gravação que aponta como origem do clipe." },
    { date: "2026-11-20", text: "Bolsonaro é internado novamente no Hospital DF Star." },
    { date: "2026-11-27", text: "Carlos Bolsonaro publica o vídeo e depois informa que ele foi gerado por IA." },
    { date: "2026-11-30", text: "O Aos Fatos publica a checagem." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>Segundo o <a href="https://www.aosfatos.org/noticias/jair-bolsonaro-hospital/" target="_blank" rel="noopener noreferrer nofollow">Aos Fatos</a>, Carlos Bolsonaro publicou o vídeo no X em 27 de novembro. Três horas depois, respondeu à própria postagem: “trata-se de um vídeo gerado por IA oriundo de foto de internação anterior”. A agência informa que procurou a equipe dele e não teve resposta até a publicação.</p>
    <p>O <a href="https://brasilemfolhas.com.br/2026/11/carlos-bolsonaro-usa-inteligencia-artificial-em-video-sobre-pai/" target="_blank" rel="noopener noreferrer nofollow">Brasil em Folhas</a> e o <a href="https://estadodoparaonline.com/carlos-bolsonaro-publica-video-feito-com-inteligencia-artificial-que-simula-recuperacao-do-pai" target="_blank" rel="noopener noreferrer nofollow">Estado do Pará Online</a> registraram o mesmo esclarecimento no dia 28. O segundo informa que o autor compartilhou a foto usada e disse que as imagens em movimento foram produzidas por inteligência artificial.</p>
    <p>O Aos Fatos fez busca reversa e apontou como origem uma gravação publicada em 4 de maio de 2025 pela Rádio Itatiaia. Nela, segundo a agência, o ex-presidente come e conversa com pessoas, em sequência diferente da que aparece no clipe. Naquele dia, ele <a href="https://agenciabrasil.ebc.com.br/politica/noticia/2025-05/jair-bolsonaro-tem-alta-apos-tres-semanas-internado-em-brasilia" target="_blank" rel="noopener noreferrer nofollow">teve alta do DF Star</a>.</p>
    <p>A agência também relata que testou o material em ferramentas de detecção de IA do Google e da OpenAI, sem resultado. A conclusão de que o vídeo é sintético se apoia na declaração do autor e na comparação com o registro antigo.</p>

    <h2>Por que o veredito é Falso</h2>
    <p>As postagens apresentam a cena como um registro de melhora na internação atual. O clipe não é esse registro. O esclarecimento do próprio autor não acompanha necessariamente cada cópia que continua circulando.</p>
    <p>A checagem trata apenas do vídeo e não avalia o estado de saúde do ex-presidente, que deve ser acompanhado pelos boletins do hospital. A <a href="/noticias/bolsonaro-internado-df-star-distensao-abdominal">internação de 20 de novembro</a> foi noticiada aqui, e outra imagem antiga já foi tema da checagem sobre a <a href="/checagem/foto-bolsonaro-equipe-medica-e-de-maio-de-2025">foto com a equipe médica</a>. Veja mais em <a href="/checagem">checagens</a>.</p>
  `,
};
