import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "alerta-policias-saidinha-50-mil-presos-dezembro-falso",
  title: "É falso que polícias emitiram alerta sobre saída de 50 mil presos em dezembro",
  summary:
    "Mensagem de WhatsApp diz que polícias alertam para saída de 50 mil presos até 18/12. A Lupa não achou alerta nem número oficial; a lei de 2024 restringiu o benefício.",
  author: "Equipe Política Diária",
  verdict: "falso",
  quick:
    "Falso. A Lupa não encontrou alerta de entidades policiais sobre saídas temporárias em 2026 nem número oficial de presos beneficiados. A mensagem é quase igual a outra desmentida em 2024.",
  claim: {
    text: "Imagem com texto encaminhado por WhatsApp diz que polícias alertam para a saída de 50 mil presos em dezembro, pede “atenção redobrada” a quem anda de carro e a pé “de hoje até 18/12” e afirma que não haverá mais saídas temporárias depois dessa.",
    origin:
      "Imagem com aparência de ter sido criada por inteligência artificial, encaminhada por WhatsApp, segundo a Lupa.",
    firstSeen: "2026-12-08",
    attribution: "Mensagem encaminhada por WhatsApp, segundo a Agência Lupa",
  },
  date: "2026-12-08",
  checkedAt: "2026-12-08T18:20:00-03:00",
  updated: "2026-12-08",
  topic: "Segurança",
  points: [
    {
      status: "falso",
      text: "Segundo a Lupa, não há alerta de entidades policiais sobre saídas temporárias de fim de ano em 2026, e o Ministério da Justiça não divulgou número de presos que terão o benefício. O número de 50 mil não tem fonte.",
    },
    {
      status: "verdade",
      text: "Saída temporária existe e vale para presos em regime semiaberto. A Lei 14.843/2024, publicada no Planalto, retirou o benefício de condenados por crime hediondo ou com violência ou grave ameaça contra a pessoa.",
    },
    {
      status: "falso",
      text: "A afirmação de que não haverá mais saídas temporárias depois desta não bate com a lei: o texto mantém a saída para frequentar curso profissionalizante, ensino médio ou superior. Segundo o Migalhas, o Congresso derrubou em 2024 o veto que permitia a saída para visita à família.",
    },
    {
      status: "atencao",
      text: "Segundo a Lupa, uma mensagem quase idêntica circulou em 2024 e foi desmentida em 17/06/2024. A Lupa também registra que, em 2025, 46 mil presos saíram no fim do ano, sem alerta policial na época; esse número vem da checagem da Lupa e não foi aberto por esta redação na fonte original.",
    },
  ],
  sources: [
    {
      label: "É falso que polícias emitiram alerta por “saidinhas” de fim de ano",
      publisher: "Agência Lupa",
      url: "https://www.agencialupa.org/verificacao/2026/12/08/e-falso-que-policias-emitiram-alerta-por-saidinhas-de-fim-de-ano/",
      kind: "agencia",
      note: "Não localizou alerta policial nem número oficial de beneficiados em 2026, descreve a mensagem e lembra que uma mensagem quase idêntica foi desmentida em 2024. Publicada em 8/12/2026, às 13h12.",
      published: "2026-12-08",
    },
    {
      label: "Lei nº 14.843, de 11 de abril de 2024",
      publisher: "Presidência da República (Planalto)",
      url: "https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/L14843.htm",
      kind: "primaria",
      note: "Altera a Lei de Execução Penal: perde a saída temporária o condenado por crime hediondo ou com violência ou grave ameaça; a saída para curso profissionalizante, ensino médio ou superior permanece.",
      published: "2024-04-11",
    },
    {
      label: "Congresso derruba veto de Lula e nega saidinha para visitas à família",
      publisher: "Migalhas",
      url: "https://www.migalhas.com.br/quentes/408308/congresso-derruba-veto-de-lula-e-nega-saidinha-para-visitas-a-familia",
      kind: "imprensa",
      note: "Em 28/05/2024, o Congresso derrubou os vetos à lei: presos em semiaberto não podem mais sair para visitar familiares, e o benefício segue para quem sai para estudar.",
      published: "2024-05-28",
    },
  ],
  timeline: [
    { date: "2024-04-11", text: "Publicada a Lei 14.843/2024, que restringe a saída temporária." },
    { date: "2024-05-28", text: "Congresso derruba vetos e proíbe a saída para visitas à família, segundo o Migalhas." },
    { date: "2024-06-17", text: "A Lupa desmente uma mensagem quase idêntica sobre alerta de polícias e saída de 50 mil presos." },
    { date: "2026-12-08", text: "A Lupa publica a checagem da nova versão da mensagem, às 13h12." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>Uma imagem encaminhada por WhatsApp afirma que polícias emitiram alerta sobre a saída de 50 mil presos em dezembro e recomenda “atenção redobrada” até 18/12. Segundo a <a href="https://www.agencialupa.org/verificacao/2026/12/08/e-falso-que-policias-emitiram-alerta-por-saidinhas-de-fim-de-ano/" target="_blank" rel="noopener noreferrer nofollow">Agência Lupa</a>, a imagem parece ter sido criada com inteligência artificial, não há alerta de entidades policiais sobre o tema em 2026 e o número de presos beneficiados não foi divulgado.</p>
    <p>A Lupa lembra que uma mensagem quase igual circulou em 2024 e foi desmentida em 17 de junho daquele ano.</p>

    <h2>O que diz a lei</h2>
    <p>A saída temporária vale para presos em regime semiaberto. A <a href="https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2024/lei/L14843.htm" target="_blank" rel="noopener noreferrer nofollow">Lei 14.843/2024</a> tirou o benefício de quem foi condenado por crime hediondo ou com violência ou grave ameaça contra a pessoa e manteve a saída para quem frequenta curso profissionalizante, ensino médio ou superior. Segundo o <a href="https://www.migalhas.com.br/quentes/408308/congresso-derruba-veto-de-lula-e-nega-saidinha-para-visitas-a-familia" target="_blank" rel="noopener noreferrer nofollow">Migalhas</a>, o Congresso derrubou em 28 de maio de 2024 o veto que permitia a saída para visita à família.</p>

    <h2>Por que o veredito é Falso</h2>
    <p>O fato central da mensagem, um alerta policial sobre 50 mil presos, não tem fonte: a Lupa não o encontrou e não há número oficial. Também não se sustenta que “não haverá mais saídas temporárias”, já que a lei mantém a saída para estudo. Esta checagem não avalia se a lei de 2024 é boa ou ruim, tema de debate entre os campos políticos.</p>
    <p>Veja também a checagem sobre o <a href="/checagem/governo-lula-nao-suspendeu-pagamento-dezembro-gas-do-povo">pagamento de dezembro do Gás do Povo</a> e as demais <a href="/checagem">checagens</a>.</p>
  `,
};
