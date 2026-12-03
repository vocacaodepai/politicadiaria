import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "plano-clima-insetos-no-lugar-da-carne-nao-ha-obrigacao",
  title: "Plano Clima cita insetos, mas não manda trocar a carne por eles",
  summary:
    "Posts dizem que o governo quer insetos no lugar da carne. O plano prevê apoiar a produção na agricultura familiar e não obriga ninguém a mudar a dieta.",
  author: "Equipe Política Diária",
  verdict: "enganoso",
  quick:
    "Enganoso. O Plano Clima de fato cita insetos comestíveis entre proteínas alternativas a apoiar na agricultura familiar, e outro documento do plano diz que o brasileiro come carne vermelha em excesso. Nenhum dos dois manda trocar carne por insetos nem fixa limite obrigatório de consumo.",
  claim: {
    text: "O governo Lula considera excessivo o consumo de carne vermelha e quer que a população, sobretudo a mais pobre, substitua a picanha e outros cortes por insetos.",
    origin:
      "Publicações em redes sociais desde o fim de novembro de 2026, com repercussão entre parlamentares da oposição, segundo a Gazeta do Paraná; o Boatos.org reproduziu versões em 02/12.",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-12-03",
  checkedAt: "2026-12-03T09:21:10-03:00",
  updated: "2026-12-03",
  topic: "Governo federal",
  points: [
    {
      status: "verdade",
      text: "A ação AGR.E.18 do Plano Setorial de Agricultura e Pecuária inclui insetos comestíveis, ao lado de leguminosas, oleaginosas, fungos, pesca artesanal e animais de pequeno porte, no incentivo a proteínas alternativas na agricultura familiar.",
    },
    {
      status: "verdade",
      text: "O Plano Setorial de Segurança Alimentar e Nutricional afirma que os brasileiros consomem carne vermelha em excesso, compara médias de 44,1 g e 53,4 g por dia com a referência de 28 g da Comissão EAT-Lancet e associa o consumo excessivo de carne bovina a doenças.",
    },
    {
      status: "falso",
      text: "Os trechos conferidos não determinam trocar carne por insetos, não obrigam ninguém a comê-los e não transformam os 28 g em limite legal ou meta de consumo. A ação dos insetos trata de produção e está com status de proposição.",
    },
    {
      status: "atencao",
      text: "A ficha da ação prevê articular a inclusão dos produtos de proteínas alternativas em programas públicos de compras. O texto não detalha quais produtos entrariam nem cria cardápio obrigatório.",
    },
    {
      status: "atencao",
      text: "Segundo o jornal A Tarde, o Ministério do Meio Ambiente respondeu que o plano não associa carne bovina a doenças. O texto do plano de segurança alimentar, porém, faz essa associação para o consumo excessivo. Prevalece aqui o documento.",
    },
  ],
  sources: [
    {
      label: "Plano Clima, Plano Setorial de Agricultura e Pecuária (ação AGR.E.18, páginas 119 e 120)",
      publisher: "Ministério do Meio Ambiente e Mudança do Clima",
      url: "https://www.gov.br/mma/pt-br/centrais-de-conteudo/publicacoes/mudanca-do-clima/plano-setorial-agricultura-pecuaria.pdf",
      kind: "primaria",
      note: "Traz o texto da ação, o ministério responsável, as metas de empreendimentos apoiados, o investimento estimado e o status de proposição.",
    },
    {
      label: "Plano Clima, Plano Setorial de Segurança Alimentar e Nutricional",
      publisher: "Ministério do Meio Ambiente e Mudança do Clima",
      url: "https://www.gov.br/mma/pt-br/centrais-de-conteudo/publicacoes/mudanca-do-clima/planosetorial-seguranca-alimentar-nutricional.pdf",
      kind: "primaria",
      note: "No diagnóstico, fala em consumo excessivo de carne vermelha, cita a POF 2017/2018 e a referência de 28 g por dia da Comissão EAT-Lancet e menciona riscos à saúde.",
    },
    {
      label: "Governo Lula quer que brasileiros comam insetos no lugar de carne?",
      publisher: "Boatos.org",
      url: "https://www.boatos.org/politica/governo-lula-quer-que-brasileiros-comam-insetos-no-lugar-de-carne.html",
      kind: "agencia",
      note: "Reproduz as versões que circulam e conclui que o plano não obriga nem propõe a substituição da carne por insetos.",
      published: "2026-12-02",
    },
    {
      label: "Governo Lula quer trocar carne por insetos? Entenda cartilha",
      publisher: "A Tarde",
      url: "https://atarde.com.br/brasil/governo-lula-quer-trocar-carne-por-insetos-entenda-o-que-cartilha-1411426",
      kind: "imprensa",
      note: "Traz a resposta do Ministério do Meio Ambiente e registra que o plano da pecuária também prevê aumentar a produtividade de carne por animal.",
      published: "2026-12-02",
    },
    {
      label: "O Governo vai obrigar o pobre a comer insetos no lugar da carne?",
      publisher: "E-farsas",
      url: "https://www.e-farsas.com/o-governo-vai-obrigar-o-pobre-a-comer-insetos-no-lugar-da-carne.html",
      kind: "agencia",
      note: "Conclui que não há imposição de troca da carne por insetos nem restrição de consumo a 28 g.",
      published: "2026-12-02",
    },
    {
      label: "Governo Lula recomenda trocar carne bovina por insetos? Entenda o que diz o Plano Clima",
      publisher: "Gazeta do Paraná",
      url: "https://gazetadoparana.com.br/publico/checagem-governo-lula-recomenda-trocar-carne-bovina-por-insetos-entenda-o-que-diz-o-plano-clima",
      kind: "imprensa",
      note: "Informa a aprovação do plano em março de 2026, o investimento estimado e aponta divergência de prazos entre o quadro-resumo e a ficha da ação.",
      published: "2026-12-02",
    },
  ],
  timeline: [
    { date: "2026-03-23", text: "Resolução do comitê interministerial aprova o Plano Clima, segundo a Gazeta do Paraná." },
    { date: "2026-12-02", text: "Com os posts em circulação, o Ministério do Meio Ambiente nega ao jornal A Tarde que o plano preveja a substituição." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>Posts afirmam que o governo Lula considera exagerado o consumo de carne vermelha e propõe que a população coma insetos no lugar dela. A origem são trechos do Plano Clima 2024-2035, conjunto de estratégias federais para a mudança do clima.</p>
    <p>No <a href="https://www.gov.br/mma/pt-br/centrais-de-conteudo/publicacoes/mudanca-do-clima/plano-setorial-agricultura-pecuaria.pdf" target="_blank" rel="noopener noreferrer nofollow">Plano Setorial de Agricultura e Pecuária</a>, a ação AGR.E.18 quer ampliar cadeias de proteínas alternativas de base agroecológica na agricultura familiar. A lista envolve leguminosas, oleaginosas, fungos comestíveis, insetos comestíveis, pesca artesanal sustentável e criação de animais de pequeno porte, como aves e peixes.</p>
    <p>A ficha indica o Ministério do Desenvolvimento Agrário como responsável, investimento estimado entre R$ 20 milhões e R$ 50 milhões e status de proposição. Entre as metas estão o apoio a 720 empreendimentos de proteínas alternativas e de base agroecológica e a até 150 de proteínas vegetais e microbianas. A <a href="https://gazetadoparana.com.br/publico/checagem-governo-lula-recomenda-trocar-carne-bovina-por-insetos-entenda-o-que-diz-o-plano-clima" target="_blank" rel="noopener noreferrer nofollow">Gazeta do Paraná</a> aponta que o quadro-resumo e a ficha trazem prazos diferentes para parte das metas.</p>

    <h2>O que o plano diz sobre carne vermelha</h2>
    <p>O trecho sobre carne está em outro documento, o <a href="https://www.gov.br/mma/pt-br/centrais-de-conteudo/publicacoes/mudanca-do-clima/planosetorial-seguranca-alimentar-nutricional.pdf" target="_blank" rel="noopener noreferrer nofollow">Plano Setorial de Segurança Alimentar e Nutricional</a>. O diagnóstico afirma que os brasileiros consomem carne vermelha em excesso: a média seria de 44,1 g por dia no quarto de menor renda e 53,4 g no de maior renda, pela Pesquisa de Orçamentos Familiares 2017/2018.</p>
    <p>O texto compara esses números com o máximo de 28 g diários sugerido pela Comissão EAT-Lancet. Reconhece que a carne bovina é fonte importante de nutrientes, mas diz que a produção em modelos convencionais pesa no clima e que o consumo excessivo está associado a doenças como alguns tipos de câncer, diabetes e problemas cardiovasculares.</p>
    <p>Ao <a href="https://atarde.com.br/brasil/governo-lula-quer-trocar-carne-por-insetos-entenda-o-que-cartilha-1411426" target="_blank" rel="noopener noreferrer nofollow">jornal A Tarde</a>, o Ministério do Meio Ambiente disse que o Plano Clima não recomenda nem prevê trocar carne por insetos, nem reduzir individualmente o consumo de carne bovina. A pasta também negou que o plano ligue a carne a doenças, ponto em que o documento setorial diz outra coisa sobre o consumo excessivo. O mesmo veículo registra que o plano da pecuária prevê aumentar a produção de carne por animal.</p>

    <h2>Por que o veredito é Enganoso</h2>
    <p>Há base real: os insetos estão no plano e o diagnóstico sobre excesso de carne também. O que as publicações fazem é juntar dois trechos de documentos diferentes e apresentá-los como uma ordem de substituição, que não aparece nos textos. Essa também é a conclusão do <a href="https://www.boatos.org/politica/governo-lula-quer-que-brasileiros-comam-insetos-no-lugar-de-carne.html" target="_blank" rel="noopener noreferrer nofollow">Boatos.org</a> e do <a href="https://www.e-farsas.com/o-governo-vai-obrigar-o-pobre-a-comer-insetos-no-lugar-da-carne.html" target="_blank" rel="noopener noreferrer nofollow">E-farsas</a>.</p>
    <p>A conferência se limita aos trechos dos dois planos setoriais que tratam de insetos e de carne vermelha. Mudanças futuras em compras públicas ou em orientações oficiais dependeriam de atos próprios. Outras verificações estão na página de <a href="/checagem">checagens</a>, e os compromissos de governo, no painel de <a href="/promessas">promessas</a>.</p>
  `,
};
