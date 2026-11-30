import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "video-protesto-recife-cobra-auxilio-das-chuvas-do-governo-estadual",
  title: "Vídeo de protesto no Recife cobra auxílio estadual, não critica corte federal",
  summary:
    "Gravação usada contra o governo Lula é de julho e mostra cobrança do Auxílio Pernambuco, de R$ 2,5 mil, pago pelo estado a vítimas das chuvas.",
  author: "Equipe Política Diária",
  verdict: "fora-de-contexto",
  quick:
    "Fora de contexto. O Estadão Verifica identificou que as imagens são de manifestação no Recife em julho de 2026, por um auxílio do governo de Pernambuco a famílias atingidas por chuvas. Não há evidência de que o vídeo trate de corte federal de benefícios.",
  claim: {
    text: "O vídeo mostraria um protesto contra o governo Lula depois do corte de mais de 50 mil auxílios no Nordeste.",
    origin:
      "Segundo o Estadão Verifica, em texto publicado pelo Terra em 30/11/2026, a gravação circula em redes sociais com a frase “O amor venceu” sobre as imagens.",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-11-30",
  checkedAt: "2026-11-30T18:26:20-03:00",
  updated: "2026-11-30",
  topic: "Benefícios sociais",
  points: [
    {
      status: "verdade",
      text: "Houve protestos no Recife em julho de 2026. Segundo o PE360, começaram no dia 7, com bloqueios em avenidas e na BR-101, para cobrar o auxílio destinado a vítimas das chuvas.",
    },
    {
      status: "falso",
      text: "O vídeo não registra reação a um corte federal. O Estadão Verifica o situou nos atos de julho pelo auxílio estadual e não achou evidência de corte de mais de 50 mil benefícios no Nordeste.",
    },
    {
      status: "verdade",
      text: "O Auxílio Pernambuco é do estado. A Lei 19.241, de 13/05/2026, autorizou até R$ 8,75 milhões para parcela única de R$ 2,5 mil por família, em 27 municípios em situação de emergência.",
    },
    {
      status: "atencao",
      text: "Em 10/07, o governo estadual afirmou ter contemplado as 3,5 mil famílias cadastradas. A secretária Andreza Pacheco disse que parte dos que reclamavam não atendia aos critérios ou não se cadastrou a tempo.",
    },
  ],
  sources: [
    {
      label: "Lei nº 19.241, de 13 de maio de 2026 (Auxílio Pernambuco)",
      publisher: "Assembleia Legislativa de Pernambuco",
      url: "https://legis.alepe.pe.gov.br/texto.aspx?id=88511",
      kind: "primaria",
      note: "Texto da lei: auxílio pago pelo Estado, parcela única de R$ 2.500, CadÚnico, dano comprovado no imóvel e residência em um dos 27 municípios listados.",
      published: "2026-05-13",
    },
    {
      label: "Vídeo mostra cobrança por auxílio em Pernambuco, não manifestação contra Lula",
      publisher: "Estadão Verifica, publicado pelo Terra",
      url: "https://www.terra.com.br/noticias/brasil/politica/video-mostra-cobranca-por-auxilio-em-pernambuco-nao-manifestacao-contra-lula,2c6f33993086b20b63e4cc7fef9b239864a4k1zj.html",
      kind: "agencia",
      note: "Situa a gravação em julho, no Recife, com base em registro semelhante do Jornal do Commercio, e cita desmentido da Reuters.",
      published: "2026-11-30",
    },
    {
      label: "Protestos por auxílio das chuvas chegam ao 3º dia",
      publisher: "Portal PE 360",
      url: "https://www.pe360.com.br/noticia/5185/ribeirao/pe-agora/protestos-por-auxilio-das-chuvas-chegam-ao-3-ordm-dia.html",
      kind: "imprensa",
      note: "Descreve os bloqueios de 7, 8 e 9 de julho no Recife. Fala em 37 cidades atendidas, número diferente dos 27 municípios listados na lei.",
      published: "2026-07-09",
    },
    {
      label: "Governo diz que pagou Auxílio Pernambuco a todas as famílias cadastradas",
      publisher: "CBN Recife",
      url: "https://www.cbnrecife.com/2026/07/10/governo-diz-que-pagou-auxilio-pernambuco-a-todas-as-familias-cadastradas/",
      kind: "imprensa",
      note: "Registra a entrevista da secretária estadual de Assistência Social sobre os pagamentos e os protestos.",
      published: "2026-07-10",
    },
    {
      label: "Lei que garante auxílio para famílias afetadas pelas chuvas é sancionada pelo governo de Pernambuco",
      publisher: "Diario de Pernambuco",
      url: "https://www.diariodepernambuco.com.br/vida-urbana/2026/05/11714198-lei-que-garante-auxilio-para-familias-afetadas-pelas-chuvas-e-sancionada-pelo-governo-do-estado.html",
      kind: "imprensa",
      note: "Informa a sanção pela governadora Raquel Lyra, publicada no Diário Oficial de 14/05.",
      published: "2026-05-14",
    },
  ],
  timeline: [
    { date: "2026-05-13", text: "Data da Lei 19.241, que cria o Auxílio Pernambuco." },
    { date: "2026-05-14", text: "A sanção da governadora Raquel Lyra é publicada no Diário Oficial do estado, segundo o Diario de Pernambuco." },
    { date: "2026-07-07", text: "Começam no Recife os protestos que cobram o auxílio, segundo o PE360." },
    { date: "2026-07-10", text: "O governo estadual diz ter pago as famílias cadastradas." },
    { date: "2026-11-30", text: "O Estadão Verifica publica a checagem do vídeo reapresentado como ato contra Lula." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>O <a href="https://www.terra.com.br/noticias/brasil/politica/video-mostra-cobranca-por-auxilio-em-pernambuco-nao-manifestacao-contra-lula,2c6f33993086b20b63e4cc7fef9b239864a4k1zj.html" target="_blank" rel="noopener noreferrer nofollow">Estadão Verifica</a> concluiu que a gravação mostra uma manifestação de julho de 2026 no Recife. Os participantes cobravam do governo de Pernambuco um auxílio emergencial de R$ 2,5 mil para famílias atingidas por chuvas. Segundo a checagem, o Jornal do Commercio havia divulgado uma gravação semelhante naquele mês.</p>
    <p>O <a href="https://www.pe360.com.br/noticia/5185/ribeirao/pe-agora/protestos-por-auxilio-das-chuvas-chegam-ao-3-ordm-dia.html" target="_blank" rel="noopener noreferrer nofollow">PE360</a> relatou três dias seguidos de bloqueios, iniciados em 7 de julho, em vias como a BR-101 e as avenidas Recife e Mascarenhas de Morais.</p>

    <h2>Quem paga o auxílio</h2>
    <p>A <a href="https://legis.alepe.pe.gov.br/texto.aspx?id=88511" target="_blank" rel="noopener noreferrer nofollow">Lei 19.241</a> autoriza o Estado de Pernambuco a transferir o dinheiro às famílias. Para receber, é preciso estar no CadÚnico, comprovar dano no imóvel e morar em um dos municípios listados. A sanção foi noticiada pelo <a href="https://www.diariodepernambuco.com.br/vida-urbana/2026/05/11714198-lei-que-garante-auxilio-para-familias-afetadas-pelas-chuvas-e-sancionada-pelo-governo-do-estado.html" target="_blank" rel="noopener noreferrer nofollow">Diario de Pernambuco</a>.</p>
    <p>A cobrança teve resposta oficial. À <a href="https://www.cbnrecife.com/2026/07/10/governo-diz-que-pagou-auxilio-pernambuco-a-todas-as-familias-cadastradas/" target="_blank" rel="noopener noreferrer nofollow">CBN Recife</a>, o governo estadual disse que as 3,5 mil famílias cadastradas haviam sido contempladas e que não previa incluir novos nomes. Esta checagem não avalia se todos os que reivindicavam o benefício tinham direito a ele.</p>

    <h2>Por que o veredito é Fora de contexto</h2>
    <p>As imagens são de um protesto verdadeiro, mas com data, motivo e alvo diferentes dos informados na publicação. O ato é de julho, anterior à versão atual, e trata de um programa estadual. Outro vídeo de protesto sobre benefícios já foi verificado em <a href="/checagem/video-protesto-cortes-bolsa-familia-vale-gas-nao-mostra-petistas-apos-reeleicao">checagem sobre Bolsa Família e vale-gás</a>.</p>
  `,
};
