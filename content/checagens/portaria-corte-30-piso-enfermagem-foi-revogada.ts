import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "portaria-corte-30-piso-enfermagem-foi-revogada",
  title: "Corte de 30% no repasse para o piso da enfermagem foi revogado em 27/11",
  summary:
    "Post diz que o governo corta 30% do repasse para o piso da enfermagem. A portaria existiu, mas foi tornada sem efeito em 27 de novembro.",
  author: "Equipe Política Diária",
  verdict: "fora-de-contexto",
  quick:
    "Fora de contexto. O Ministério da Saúde publicou uma portaria que reduzia em 30% a assistência da União para o piso e previa o fim do repasse em 2033. Outra portaria, de 27 de novembro, tornou a medida sem efeito e preservou os critérios anteriores.",
  claim: {
    text: "Governo Lula corta 30% dos repasses para o piso salarial de enfermagem e prevê fim do financiamento até 2033.",
    origin:
      "Publicação no Facebook e no WhatsApp, com mais de 8,4 mil compartilhamentos no Facebook, segundo a Lupa.",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-12-04",
  checkedAt: "2026-12-04T18:25:00-03:00",
  updated: "2026-12-04",
  topic: "Saúde",
  points: [
    {
      status: "verdade",
      text: "A Portaria GM/MS nº 12.566, de 25 de novembro, previa redução de 30% na assistência financeira complementar da União já em 2026, com cortes progressivos até 2033.",
    },
    {
      status: "falso",
      text: "O corte não está em vigor. A Portaria GM/MS nº 12.611, de 27 de novembro, tornou sem efeito a norma anterior.",
    },
    {
      status: "atencao",
      text: "A revogação não reajusta o piso. Em 1º de dezembro, o Brasil 61 observou que ela também não confirmava, por si só, o pagamento da parcela de novembro.",
    },
  ],
  sources: [
    {
      label: "Portaria que previa corte de 30% no piso da enfermagem foi cancelada",
      publisher: "Lupa",
      url: "https://www.agencialupa.org/verificacao/2026/12/04/portaria-que-previa-corte-de-30-no-piso-da-enfermagem-foi-cancelada/",
      kind: "agencia",
      note: "Registra a publicação como circulou e traz nota do Ministério da Saúde sobre a continuidade dos repasses.",
      published: "2026-12-04",
    },
    {
      label: "Portaria GM/MS nº 12.611, de 27 de novembro de 2026 (reprodução do Diário Oficial da União)",
      publisher: "Atlas Público",
      url: "https://atlaspublico.com.br/regulacao/dou/portaria-gm-ms-n-12-611-de-27-de-novembro-de-2026-951509",
      kind: "referencia",
      note: "Reproduz o texto que torna sem efeito a Portaria nº 12.566, assinado pelo ministro Alexandre Padilha. Não é o portal oficial do Diário Oficial.",
      published: "2026-11-27",
    },
    {
      label: "Ministério da Saúde revoga portaria que reduzia repasses para o pagamento do piso da Enfermagem",
      publisher: "Cofen",
      url: "https://www.cofen.gov.br/ministerio-da-saude-revoga-portaria-que-reduzia-repasses-para-o-pagamento-do-piso-da-enfermagem/",
      kind: "referencia",
      note: "Conselho Federal de Enfermagem. Descreve o corte previsto, a revogação em edição extra e a preservação dos critérios anteriores.",
      published: "2026-11-28",
    },
    {
      label: "Piso da enfermagem: Ministério da Saúde revoga corte de 30% nos repasses federais e mantém financiamento",
      publisher: "Brasil 61",
      url: "https://brasil61.com/n/piso-da-enfermagem-ministerio-da-saude-revoga-corte-de-30-nos-repasses-federais-e-mantem-financiamento-bras2617543",
      kind: "imprensa",
      note: "Detalha o cronograma da norma revogada, os valores do piso e a ressalva sobre a parcela de novembro.",
      published: "2026-12-01",
    },
  ],
  timeline: [
    { date: "2026-11-25", text: "É editada a Portaria GM/MS nº 12.566, com a redução gradual do repasse federal." },
    { date: "2026-11-27", text: "A Portaria GM/MS nº 12.611, em edição extra do Diário Oficial, torna a norma anterior sem efeito." },
    { date: "2026-12-04", text: "A Lupa publica checagem sobre post que ainda apresenta o corte como medida do governo." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>A publicação checada pela <a href="https://www.agencialupa.org/verificacao/2026/12/04/portaria-que-previa-corte-de-30-no-piso-da-enfermagem-foi-cancelada/" target="_blank" rel="noopener noreferrer nofollow">Lupa</a> afirma que o governo corta 30% dos repasses para o piso da enfermagem e prevê o fim do financiamento até 2033. A norma com esse conteúdo existiu: é a Portaria GM/MS nº 12.566, de 25 de novembro.</p>
    <p>Segundo o <a href="https://brasil61.com/n/piso-da-enfermagem-ministerio-da-saude-revoga-corte-de-30-nos-repasses-federais-e-mantem-financiamento-bras2617543" target="_blank" rel="noopener noreferrer nofollow">Brasil 61</a>, o cronograma começava com redução de 30% em 2026, subia dez pontos por ano a partir de 40% em 2027 e chegava à extinção do repasse em 2033.</p>
    <p>Dois dias depois, a <a href="https://atlaspublico.com.br/regulacao/dou/portaria-gm-ms-n-12-611-de-27-de-novembro-de-2026-951509" target="_blank" rel="noopener noreferrer nofollow">Portaria GM/MS nº 12.611</a>, assinada pelo ministro Alexandre Padilha, tornou a anterior sem efeito. O <a href="https://www.cofen.gov.br/ministerio-da-saude-revoga-portaria-que-reduzia-repasses-para-o-pagamento-do-piso-da-enfermagem/" target="_blank" rel="noopener noreferrer nofollow">Cofen</a> informa que os critérios anteriores de financiamento federal foram preservados.</p>

    <h2>O que a revogação não resolve</h2>
    <p>A revogação devolve a regra de repasse ao que valia antes. Ela não altera os valores do piso, que o Brasil 61 informa serem de R$ 4.750 para enfermeiros, R$ 3.325 para técnicos e R$ 2.375 para auxiliares e parteiras.</p>
    <p>A mesma reportagem relata que a Confederação Nacional de Municípios e a Frente Nacional de Prefeitas e Prefeitos pressionaram pela revisão da medida. O Cofen também cita a mobilização do deputado Bruno Farias.</p>

    <h2>Por que o veredito é Fora de contexto</h2>
    <p>O corte descrito no post estava de fato em uma portaria publicada pelo governo. O problema é apresentá-lo como medida em vigor sem informar que ele foi tornado sem efeito em 27 de novembro.</p>
    <p>Outras verificações estão na página de <a href="/checagem">checagens</a>.</p>
  `,
};
