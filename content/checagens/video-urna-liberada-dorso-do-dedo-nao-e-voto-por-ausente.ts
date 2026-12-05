import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "video-urna-liberada-dorso-do-dedo-nao-e-voto-por-ausente",
  title: "Vídeo de mesária com o dorso do dedo na urna não prova voto por ausente",
  summary:
    "Gravação de 2022 voltou a circular com legenda de 2026. Segundo o TSE, sem biometria a urna exige o ano de nascimento do eleitor e a digital do mesário.",
  author: "Equipe Política Diária",
  verdict: "enganoso",
  quick:
    "Enganoso. O vídeo não é de 2026: segundo o Estadão Verifica, já havia sido desmentido nas eleições de 2022. O TSE informou na época que houve quatro tentativas sem sucesso de ler a biometria e que a alternativa é a habilitação pelo ano de nascimento, que o mesário não tem no caderno de votação.",
  claim: {
    text: "Um vídeo mostraria que qualquer mesário pode votar no lugar de um eleitor ausente, porque a urna aceitaria até o dorso do dedo do mesário e acenderia uma luz verde com a palavra “liberado”, o que permitiria fraudar a eleição.",
    origin:
      "Vídeo em redes sociais, com legenda que indica o ano de 2026, segundo checagem do Estadão Verifica publicada em 04/12/2026.",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-12-05",
  checkedAt: "2026-12-05T09:18:40-03:00",
  updated: "2026-12-05",
  topic: "Eleições 2026",
  points: [
    {
      status: "verdade",
      text: "Existe um caminho para votar quando a digital não é reconhecida: segundo o Estadão Verifica, o eleitor informa o ano de nascimento, comprovado em documento, assina o caderno de votação e o mesário libera a urna com a própria digital.",
    },
    {
      status: "falso",
      text: "A gravação não é atual. O Estadão Verifica informa que ela foi desmentida nas eleições de 2022, e O Antagonista publicou em 04/11/2022 um desmentido sobre vídeo de mesária com a mesma alegação.",
    },
    {
      status: "falso",
      text: "A cena não demonstra voto por ausente. Segundo o Estadão Verifica, o terminal do mesário aparece no vídeo sem dados de eleitor, e a luz verde com “liberado” indica apenas que a urna não está ocupada.",
    },
    {
      status: "atencao",
      text: "O TSE explicou, segundo O Antagonista, que a liberação feita sem a digital do eleitor fica registrada no log da urna, com a informação de quem liberou, e pode ser consultada em auditoria.",
    },
    {
      status: "atencao",
      text: "A página Fato ou Boato da Justiça Eleitoral sobre o vídeo recusou o acesso (erro 403) nesta conferência. O que atribuímos ao TSE vem dos dois veículos que reproduzem a explicação do tribunal.",
    },
  ],
  sources: [
    {
      label: "Vídeo não mostra mesária liberando urna para votação no lugar de eleitor ausente",
      publisher: "Estadão Verifica",
      url: "https://www.estadao.com.br/estadao-verifica/enganoso-video-mesaria-forja-fraude-eleitor-faltar-eleicoes/",
      kind: "agencia",
      note: "Classifica como enganoso, informa que o vídeo circula com legenda de 2026 e é de 2022, descreve o passo a passo da liberação e a leitura da tela e da luz verde.",
      published: "2026-12-04",
    },
    {
      label: "Fake: mesários conseguem votar no lugar de eleitores ausentes",
      publisher: "O Antagonista",
      url: "https://oantagonista.com.br/fact-checking/fake-mesarios-conseguem-votar-no-lugar-de-eleitores-ausentes/",
      kind: "imprensa",
      note: "Texto de 2022 que reproduz o esclarecimento do TSE: quatro tentativas de biometria sem sucesso, liberação pelo ano de nascimento e registro no log. Diz que o sistema já estava liberado quando a mulher posiciona o dedo.",
      published: "2022-11-04",
    },
  ],
  timeline: [
    { date: "2022-11-04", text: "O Antagonista publica o esclarecimento do TSE sobre o vídeo de uma mesária que alegava ser possível votar por ausentes." },
    { date: "2026-12-04", text: "O Estadão Verifica publica nova checagem porque a gravação voltou a circular com legenda de 2026." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>No vídeo, uma mesária encosta o dorso do dedo no leitor biométrico, mostra uma indicação verde com a palavra “liberado” e afirma que qualquer mesário pode votar por quem faltou. Segundo o <a href="https://www.estadao.com.br/estadao-verifica/enganoso-video-mesaria-forja-fraude-eleitor-faltar-eleicoes/" target="_blank" rel="noopener noreferrer nofollow">Estadão Verifica</a>, a peça circula com uma legenda de 2026, mas já havia sido desmentida nas eleições de 2022.</p>
    <p>Naquele ano, o TSE informou que a mulher havia feito quatro tentativas de ler a biometria do eleitor, sem sucesso. A <a href="https://oantagonista.com.br/fact-checking/fake-mesarios-conseguem-votar-no-lugar-de-eleitores-ausentes/" target="_blank" rel="noopener noreferrer nofollow">publicação de O Antagonista em novembro de 2022</a> reproduz a explicação e a avaliação do tribunal de que a mesária “se aproveitou do cargo para disseminar desinformação”.</p>

    <h2>Como a urna é liberada sem a digital do eleitor</h2>
    <p>De acordo com o Estadão Verifica, o mesário confere o documento e digita o CPF ou o título no terminal, que passa a exibir os dados do eleitor. Se a digital não é reconhecida após até quatro tentativas, a saída é informar o ano de nascimento, que não consta no caderno de votação. O eleitor também precisa assinar o caderno.</p>
    <p>Depois disso, o mesário ainda libera a urna com a própria digital. Segundo o TSE, ela é comparada com as biometrias de mesários que o equipamento conhece, e o log registra quem fez a liberação. O site já mostrou a regra para o <a href="/noticias/tse-eleitor-sem-biometria-pode-votar-segundo-turno">eleitor sem biometria no 2º turno</a>.</p>

    <h2>Por que o veredito é Enganoso</h2>
    <p>A gravação existe e o procedimento sem biometria também, mas a conclusão não se sustenta. Segundo o Estadão Verifica, a tela do terminal aparece sem qualquer dado de eleitor, o que não ocorreria em uma liberação, e a luz verde só indica que a urna está desocupada.</p>
    <p>As duas fontes descrevem a cena de formas diferentes em um ponto. O Antagonista afirma que o sistema já estava liberado pelo ano de nascimento quando o dedo é posicionado. O Estadão Verifica diz que as imagens não mostram urna liberada para votação. Nos dois relatos, não é o dorso do dedo que autoriza um voto.</p>
    <p>O site já checou outra versão da suspeita, a de que <a href="/checagem/mesarios-votam-no-lugar-de-ausentes-apos-17h">mesários votariam por ausentes depois das 17h</a>. Veja as demais <a href="/checagem">checagens</a>.</p>
  `,
};
