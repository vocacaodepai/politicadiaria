import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "video-transferencia-votos-brancos-nulos-lula-e-falso",
  title: "Vídeo de votos nulos passando para Lula no sistema do TSE é falso",
  summary:
    "Gravação mostra um painel que moveria votos brancos e nulos para Lula. A tela usa domínio que o TSE não tem, e quem a divulgou recuou.",
  author: "Equipe Política Diária",
  verdict: "falso",
  quick:
    "Falso. O painel do vídeo exibe um e-mail terminado em tse.gov.br, mas o domínio do tribunal é tse.jus.br. O empresário que divulgou a gravação recuou no dia seguinte.",
  claim: {
    text: "Um vídeo mostraria, dentro do sistema do TSE, votos brancos e nulos sendo transferidos para Lula durante a apuração.",
    origin: "Vídeo de cerca de 10 segundos, divulgado em 7 de dezembro e compartilhado em perfis de direita, segundo o Metrópoles.",
    firstSeen: "2026-12-07",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-12-14",
  checkedAt: "2026-12-14T18:20:00-03:00",
  updated: "2026-12-14",
  topic: "Eleições 2026",
  points: [
    {
      status: "verdade",
      text: "O vídeo circulou a partir de 7 de dezembro e mostra parte de um monitor com contadores de votos brancos, votos nulos e votos de Lula.",
    },
    {
      status: "falso",
      text: "A tela não é prova de acesso ao TSE: traz o endereço admin@tse.gov.br, e o tribunal usa o domínio tse.jus.br.",
    },
    {
      status: "atencao",
      text: "O empresário Felipe Cecílio, que divulgou a gravação, recuou em 8 de dezembro, mas o vídeo continuou a ser compartilhado.",
    },
  ],
  sources: [
    {
      label: "Para deslegitimar eleições, empresário espalha vídeo enganoso com transferência de votos para Lula",
      publisher: "Estadão Verifica (no Terra)",
      url: "https://www.terra.com.br/noticias/brasil/politica/para-deslegitimar-eleicoes-empresario-espalha-video-enganoso-com-transferencia-de-votos-para-lula,d3c867e0abe70e251a513eba1ff60357rma33zuo.html",
      kind: "agencia",
      note: "Aponta o domínio errado na tela, explica a conferência pelos boletins de urna e registra o recuo. A agência classificou o vídeo como enganoso.",
      published: "2026-12-14",
    },
    {
      label: "Milionário reconhece que anunciou 'prova' fake de fraude nas urnas",
      publisher: "Metrópoles",
      url: "https://www.metropoles.com/colunas/demetrio-vecchioli/milionario-reconhece-que-anunciou-prova-fake-de-fraude-nas-urnas",
      kind: "imprensa",
      note: "Coluna de Demétrio Vecchioli: registra que o empresário reconheceu em 8 de dezembro que o vídeo era falso.",
      published: "2026-12-10",
    },
  ],
  timeline: [
    { date: "2026-12-07", text: "Felipe Cecílio diz ter identificado quem gravou a suposta transferência, e o vídeo circula em perfis de direita." },
    { date: "2026-12-08", text: "O empresário recua em publicação no X." },
    { date: "2026-12-14", text: "O Estadão Verifica publica a checagem da gravação." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>Segundo o <a href="https://www.terra.com.br/noticias/brasil/politica/para-deslegitimar-eleicoes-empresario-espalha-video-enganoso-com-transferencia-de-votos-para-lula,d3c867e0abe70e251a513eba1ff60357rma33zuo.html" target="_blank" rel="noopener noreferrer nofollow">Estadão Verifica</a>, o vídeo mostra um painel com a frase “root access granted: admin@tse.gov.br”. O domínio do Tribunal Superior Eleitoral termina em “.jus.br”, e todos os funcionários usam endereços “@tse.jus.br”, afirma Marcos Simplício, coordenador da Comissão Especial de Cibersegurança da Sociedade Brasileira de Computação. Ele disse ao Estadão que a falsificação “ficou ruim”.</p>
    <p>A mesma checagem explica que uma transferência de votos durante a apuração deixaria a totalização diferente dos boletins de urna, documentos que o TSE publica em seu site. Cada seção eleitoral tem o seu boletim, o que permite conferir o resultado urna por urna.</p>
    <p>O <a href="https://www.metropoles.com/colunas/demetrio-vecchioli/milionario-reconhece-que-anunciou-prova-fake-de-fraude-nas-urnas" target="_blank" rel="noopener noreferrer nofollow">Metrópoles</a> informa que Felipe Cecílio, ex-candidato a deputado federal pelo PSDB de Goiás, reconheceu em 8 de dezembro que a gravação era falsa. O Estadão descreve o recuo de forma mais contida: o empresário disse que a filmagem não comprovava manipulação.</p>

    <h2>Por que o veredito é Falso</h2>
    <p>A tela apresentada como sistema do tribunal usa um endereço que não pertence à Justiça Eleitoral, e nenhuma das fontes abertas traz indício de que a transferência tenha ocorrido. O Estadão Verifica classificou o conteúdo como enganoso; aqui o selo é falso porque a alegação checada é a de que a gravação mostra votos sendo desviados.</p>
    <p>Leia também a checagem sobre <a href="/checagem/soma-tres-boletins-urna-teixeira-de-freitas-nao-comprova-fraude">a soma de boletins de urna apresentada como prova de fraude</a> e outras <a href="/checagem">checagens</a>.</p>
  `,
};
