import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "escala-5x2-folga-na-quarta-e-fim-de-horas-extras-enganoso",
  title: "Escala 5x2 não corta hora extra nem obriga folga na quarta",
  summary:
    "Post diz que a escala 5x2 fará todos saírem mais tarde, sem hora extra e com folga na quarta. A hora extra continua e não há dia de folga fixado.",
  author: "Equipe Política Diária",
  verdict: "enganoso",
  quick:
    "Enganoso. A escala 5x2 não acaba com a hora extra nem marca folga para a quarta-feira. O dia de trabalho pode ficar mais longo para quem hoje distribui a jornada em seis dias, mas isso não vale para todos: o teto semanal cai de 44 para 42 horas em 16/12/2026.",
  claim: {
    text: "A escala 5x2 “ferrou o trabalhador”: seria preciso “trabalhar até mais tarde todos os dias” e “folgar na quarta-feira”, sem receber horas extras.",
    origin:
      "Segundo a Lupa, a mensagem circulou em publicações no Facebook e no WhatsApp, com mais de 363 compartilhamentos quando a agência publicou a checagem, em 09/12/2026.",
    attribution: "Publicações em redes sociais, segundo a Lupa",
  },
  date: "2026-12-09",
  checkedAt: "2026-12-09T18:20:00-03:00",
  updated: "2026-12-09",
  topic: "Trabalho",
  points: [
    {
      status: "verdade",
      text: "Quem trabalha 44 horas em seis dias, cerca de 7h20 por dia, e passar a cinco dias pode ter expediente mais longo: 42 horas divididas por cinco dão 8h24.",
    },
    {
      status: "falso",
      text: "A hora extra não acabou. A Secretaria de Relações Institucionais informa que o divisor do salário-hora cai de 220 para 210, o que aumenta o valor usado no cálculo das horas extras.",
    },
    {
      status: "falso",
      text: "Nenhuma norma manda folgar na quarta-feira. A Emenda 141 garante dois repousos por semana, um deles preferencialmente aos domingos, e o governo informa que eles não precisam ser seguidos.",
    },
    {
      status: "atencao",
      text: "Uma liminar do ministro Flávio Dino permite jornadas de 8h24, sem adicional sobre os 24 minutos, onde não houver acordo ou convenção coletiva até 15/12/2026. O Plenário do STF ainda não tinha julgado o caso em 08/12.",
    },
  ],
  sources: [
    {
      label: "Emenda Constitucional nº 141, de 16 de outubro de 2026",
      publisher: "Presidência da República (Planalto)",
      url: "https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc141.htm",
      kind: "primaria",
      note: "Fixa dois repousos semanais, um preferencialmente aos domingos, e o teto de 42 horas após dois meses e de 40 horas um ano depois.",
      published: "2026-10-16",
    },
    {
      label: "Presidente Lula assina decreto que regulamenta a escala 5x2",
      publisher: "Secretaria de Relações Institucionais",
      url: "https://www.gov.br/sri/pt-br/lula-assina-o-decreto-do-fim-da-escala-6x1",
      kind: "primaria",
      note: "Informa o Decreto 13.173/2026, as datas das duas etapas, o novo divisor do salário-hora e que os dois repousos não precisam ser consecutivos.",
      published: "2026-11-19",
    },
    {
      label: "É falso que escala 5x2 aumenta jornada diária, corta horas extras e obriga folga às quartas",
      publisher: "Lupa",
      url: "https://www.agencialupa.org/verificacao/2026/12/09/e-falso-que-escala-5x2-aumenta-jornada-diaria-corta-horas-extras-e-obriga-folga-as-quartas/",
      kind: "agencia",
      note: "Registra a mensagem e o alcance e classifica como falsa. Diz que a folga depende do contrato de trabalho.",
      published: "2026-12-09",
    },
    {
      label: "Fim da escala 6x1: Dino mantém prazo de transição e flexibiliza folgas",
      publisher: "Migalhas",
      url: "https://www.migalhas.com.br/quentes/468490/fim-da-escala-6x1-dino-mantem-prazo-de-transicao-e-flexibiliza-folgas",
      kind: "imprensa",
      note: "Descreve a liminar que admite jornadas de 8h24 sem hora extra sobre os 24 minutos na falta de acordo coletivo até 15/12/2026.",
      published: "2026-11-12",
    },
    {
      label: "5x2: Dino deve liberar ações para julgamento nesta semana",
      publisher: "CNN Brasil",
      url: "https://www.cnnbrasil.com.br/blogs/luisa-martins/politica/5x2-dino-deve-liberar-acoes-para-julgamento-nesta-semana/",
      kind: "imprensa",
      note: "Informa que a liminar seguia válida em 08/12 e que o julgamento no plenário físico ainda não tinha ocorrido.",
      published: "2026-12-08",
    },
  ],
  timeline: [
    { date: "2026-10-16", text: "É promulgada a Emenda Constitucional 141, com dois repousos semanais e redução gradual da jornada." },
    { date: "2026-11-12", text: "Flávio Dino decide em liminar sobre a transição e mantém o início em 16/12/2026." },
    { date: "2026-11-19", text: "É assinado o Decreto 13.173, que regulamenta a emenda." },
    { date: "2026-12-09", text: "A Lupa publica a checagem da mensagem sobre folga na quarta e horas extras." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>A <a href="https://www.planalto.gov.br/ccivil_03/constituicao/emendas/emc/emc141.htm" target="_blank" rel="noopener noreferrer nofollow">Emenda Constitucional 141</a> garante repouso semanal remunerado de dois dias, “um dos quais preferencialmente aos domingos”. O texto não cita a quarta-feira. Segundo a <a href="https://www.agencialupa.org/verificacao/2026/12/09/e-falso-que-escala-5x2-aumenta-jornada-diaria-corta-horas-extras-e-obriga-folga-as-quartas/" target="_blank" rel="noopener noreferrer nofollow">Lupa</a>, o dia da folga depende do contrato de trabalho.</p>
    <p>A jornada semanal máxima passa de 44 para 42 horas em 16 de dezembro de 2026 e para 40 horas em 16 de dezembro de 2027. A <a href="https://www.gov.br/sri/pt-br/lula-assina-o-decreto-do-fim-da-escala-6x1" target="_blank" rel="noopener noreferrer nofollow">Secretaria de Relações Institucionais</a> informa que o salário não é reduzido e que o valor da hora sobe. No exemplo do governo, para um salário de R$ 3 mil, a hora passa de R$ 13,64 para R$ 14,29 na primeira etapa. A convocação no segundo dia de folga só é admitida em caráter excepcional, com pagamento de hora extra.</p>

    <h2>Quando o expediente fica mais longo</h2>
    <p>A conta muda conforme a escala atual de cada pessoa. Quem faz 44 horas em seis dias trabalha em média 7h20 por dia e, em cinco dias de 42 horas, pode chegar a 8h24. Quem já faz 44 horas de segunda a sexta, perto de 8h48 por dia, tende a sair mais cedo com o novo teto.</p>
    <p>Sem acordo ou convenção coletiva até 15 de dezembro, a <a href="/noticias/stf-jornada-8h24-sem-hora-extra-transicao-42-horas">liminar de Dino sobre as 8h24</a> permite essa distribuição sem adicional sobre os 24 minutos. A <a href="https://www.migalhas.com.br/quentes/468490/fim-da-escala-6x1-dino-mantem-prazo-de-transicao-e-flexibiliza-folgas" target="_blank" rel="noopener noreferrer nofollow">Migalhas</a> detalha a regra, e a <a href="https://www.cnnbrasil.com.br/blogs/luisa-martins/politica/5x2-dino-deve-liberar-acoes-para-julgamento-nesta-semana/" target="_blank" rel="noopener noreferrer nofollow">CNN Brasil</a> informou em 8 de dezembro que ela continuava válida. O caso foi levado ao <a href="/noticias/fux-destaque-6x1-plenario-fisico-stf">plenário físico por um destaque de Luiz Fux</a>.</p>

    <h2>Por que o veredito é Enganoso</h2>
    <p>A mensagem parte de algo que pode acontecer, o expediente diário maior para parte dos trabalhadores, e junta a isso duas afirmações sem base: o fim da hora extra e a folga obrigatória na quarta. A Lupa classificou o conjunto como falso. Como o dia mais longo é possível em alguns casos, adotamos o selo menos severo.</p>
    <p>Para saber como fica o seu horário, confira o contrato e a convenção coletiva da categoria. Veja também o que muda com o <a href="/noticias/lula-assina-decreto-jornada-5x2-regras-16-dezembro">decreto da jornada 5x2</a> e a checagem sobre o <a href="/checagem/escala-5x2-uma-falta-nao-autoriza-desconto-de-quatro-dias">desconto por falta na escala 5x2</a>.</p>
  `,
};
