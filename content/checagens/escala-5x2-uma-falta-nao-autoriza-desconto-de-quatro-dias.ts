import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "escala-5x2-uma-falta-nao-autoriza-desconto-de-quatro-dias",
  title: "Post engana sobre desconto de 4 dias de salário por uma falta na escala 5x2",
  summary:
    "A falta injustificada pode custar o dia e o repouso, mas a portaria da escala 5x2 dá um valor único aos dois dias de descanso, e não dois descontos.",
  author: "Equipe Política Diária",
  verdict: "enganoso",
  quick:
    "Enganoso. Quem falta sem justificativa pode perder o dia não trabalhado e a remuneração do repouso da semana, regra que já existia em lei. A portaria da escala 5x2 trata os dois dias de descanso como um valor único, e nenhum dos dispositivos conferidos prevê desconto de quatro dias por uma falta.",
  claim: {
    text: "Com a escala 5x2, uma única falta injustificada autorizaria o patrão a descontar até quatro dias do salário do empregado.",
    origin:
      "Segundo a Lupa, a frase circulou em uma imagem no WhatsApp em novembro de 2026, junto da informação de que a hora trabalhada subiria R$ 0,74.",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-11-30",
  checkedAt: "2026-11-30T09:25:00-03:00",
  updated: "2026-11-30",
  topic: "Trabalho",
  points: [
    {
      status: "verdade",
      text: "A falta sem motivo justificado pode levar à perda da remuneração do repouso semanal, além do dia não trabalhado. A Lei 605/1949 já condicionava esse pagamento ao cumprimento do horário na semana.",
    },
    {
      status: "falso",
      text: "A escala 5x2 não transforma o sábado e o domingo em dois descontos. Pelo art. 11 da Portaria MTE 2.041/2026, para quem recebe por dia, semana, quinzena ou mês, os dois repousos valem, juntos, um dia de trabalho.",
    },
    {
      status: "atencao",
      text: "Semanas com feriado exigem conferir o dia em que ele caiu e como é pago. A portaria impede acumular a remuneração do repouso e a do feriado que caiam no mesmo dia.",
    },
    {
      status: "atencao",
      text: "As faltas legalmente justificadas, como as por doença comprovada, não prejudicam o pagamento do repouso.",
    },
  ],
  sources: [
    {
      label: "Lei nº 605, de 5 de janeiro de 1949",
      publisher: "Presidência da República (Planalto)",
      url: "https://planalto.gov.br/ccivil_03/leis/l0605.htm",
      kind: "primaria",
      note: "O art. 6º afasta a remuneração do repouso de quem, sem motivo justificado, não trabalhou toda a semana anterior cumprindo o horário, e lista as justificativas.",
      published: "1949-01-14",
    },
    {
      label: "Portaria MTE nº 2.041, de 19 de novembro de 2026 (reprodução do texto do DOU)",
      publisher: "Atlas Público",
      url: "https://atlaspublico.com.br/regulacao/dou/portaria-mte-n-2-041-de-19-de-novembro-de-2026-938197",
      kind: "referencia",
      note: "Reproduz os arts. 11 e 12: valor conjunto dos dois repousos, perda desse valor único por falta injustificada e feriado sem acúmulo. A página do Diário Oficial não abriu na checagem.",
    },
    {
      label: "Publicada Portaria MTE nº 2.041/2026 com regras complementares sobre a escala 5x2",
      publisher: "SINAIT",
      url: "https://www.sinait.org.br/noticia/23487/publicada-portaria-mte-no-20412026-que-estabelece-regras-complementares-sobre-a-escala-5x2-ec-1412026",
      kind: "referencia",
      note: "Informa que a falta injustificada na semana implica a perda da remuneração do repouso em valor único e que as obrigações são exigíveis a partir de 16/12/2026.",
      published: "2026-11-23",
    },
    {
      label: "Fim da escala 6x1 não altera regras de desconto por falta injustificada",
      publisher: "Lupa",
      url: "https://www.agencialupa.org/verificacao/2026/11/25/fim-da-escala-6x1-nao-altera-regras-de-desconto-por-falta-injustificada/",
      kind: "agencia",
      note: "Classifica a imagem como falta de contexto. Explica o desconto pelo art. 130 da CLT e cita como exemplo só os dias não trabalhados, sem detalhar a perda do repouso prevista na Lei 605.",
      published: "2026-11-25",
    },
    {
      label: "Uma falta pode custar quatro dias de salário com o fim da escala 6x1?",
      publisher: "Gazeta do Paraná",
      url: "https://gazetadoparana.com.br/publico/checagem-uma-falta-pode-custar-quatro-dias-de-salario-com-o-fim-da-escala-6x1",
      kind: "imprensa",
      note: "Classifica como falso o desconto de quatro dias, com exemplo de falta na quarta-feira em semana sem feriado, e informa que a retificação de 25/11 manteve a regra.",
      published: "2026-11-26",
    },
  ],
  timeline: [
    { date: "1949-01-05", text: "A Lei 605 disciplina o repouso semanal remunerado e as condições para pagá-lo." },
    { date: "2026-11-23", text: "É publicada a Portaria MTE 2.041, datada de 19/11, com regras para a escala 5x2." },
    { date: "2026-11-25", text: "A Lupa publica a verificação da imagem que fala em quatro dias de desconto." },
    { date: "2026-11-26", text: "A Gazeta do Paraná publica checagem sobre a mesma alegação." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>A <a href="https://planalto.gov.br/ccivil_03/leis/l0605.htm" target="_blank" rel="noopener noreferrer nofollow">Lei 605/1949</a> já previa que a remuneração do repouso não é devida quando o empregado, sem motivo justificado, deixa de cumprir integralmente o horário na semana. A perda, portanto, não nasceu com a escala 5x2.</p>
    <p>A Portaria MTE 2.041/2026, que complementa a <a href="/noticias/emenda-141-promulgada-fim-escala-6x1">Emenda 141</a>, garante dois repousos por semana. Na <a href="https://atlaspublico.com.br/regulacao/dou/portaria-mte-n-2-041-de-19-de-novembro-de-2026-938197" target="_blank" rel="noopener noreferrer nofollow">reprodução do texto publicado no Diário Oficial</a>, o art. 11 diz que a remuneração dos dois dias, em conjunto, equivale a um dia de trabalho para quem recebe por dia, semana, quinzena ou mês, contadas as horas extras habituais.</p>
    <p>O art. 12 prevê que a falta injustificada leva à perda desse valor único. O mesmo artigo preserva o direito nas ausências legalmente justificadas e define a semana como o período de segunda a domingo.</p>

    <h2>Como fica a conta</h2>
    <p>A <a href="https://gazetadoparana.com.br/publico/checagem-uma-falta-pode-custar-quatro-dias-de-salario-com-o-fim-da-escala-6x1" target="_blank" rel="noopener noreferrer nofollow">Gazeta do Paraná</a> exemplifica com um mensalista que trabalha de segunda a sexta e falta na quarta sem justificar, em semana sem feriado. O desconto pode abranger o dia da falta e o valor do repouso, equivalente a mais um dia. Contar sábado e domingo separadamente contraria o art. 11.</p>
    <p>Para feriados, o veículo recomenda verificar a data e a forma de pagamento naquela semana, e conclui que a presença de um feriado, sozinha, não sustenta a conta de quatro diárias.</p>

    <h2>A diferença entre as checagens</h2>
    <p>A <a href="https://www.agencialupa.org/verificacao/2026/11/25/fim-da-escala-6x1-nao-altera-regras-de-desconto-por-falta-injustificada/" target="_blank" rel="noopener noreferrer nofollow">Lupa</a> concorda que a nova escala não mudou as regras de desconto, mas cita o art. 130 da CLT e dá como exemplo a perda apenas dos dias não trabalhados. A lei de 1949 e a portaria mostram que o repouso da semana também pode ser afetado.</p>
    <p>Sobre o R$ 0,74 da mesma imagem, a Lupa explica que o número corresponde à variação do salário-hora de quem ganha o salário mínimo, usado no cálculo de horas extras, sem aumento do salário mensal.</p>

    <h2>Por que o veredito é Enganoso</h2>
    <p>Há um fato verdadeiro na imagem: a falta sem justificativa pode custar mais que o próprio dia. A conclusão de que a escala 5x2 permite descontar quatro dias por uma falta não aparece na lei nem nos artigos da portaria que tratam do repouso.</p>
    <p>As normas são alvo de contestação no Supremo, como mostra a notícia sobre a <a href="/noticias/cni-aciona-supremo-contra-portaria-2041-jornada">ação da CNI contra o decreto e a portaria</a>. Veja outras verificações em <a href="/checagem">checagens</a>.</p>
  `,
};
