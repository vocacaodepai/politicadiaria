import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "megafuracao-categoria-5-sudeste-nao-ha-alerta",
  title: "É falso que um megafuracão categoria 5 vá atingir o Sudeste",
  summary:
    "Mensagens falam em furacão F5 de 450 km/h em São Paulo, Rio e Espírito Santo. Não há alerta do Inmet e o texto mistura escalas diferentes.",
  author: "Equipe Política Diária",
  verdict: "falso",
  quick:
    "Falso. O Inmet não anunciou furacão para o Sudeste. A mensagem mistura a escala de furacões com a escala Fujita, que mede tornados. Os avisos recentes do instituto tratavam de tempestades.",
  claim: {
    text: "Um megafuracão F5, ou de categoria 5, com ventos de 450 km/h, devastaria São Paulo, Rio de Janeiro e Espírito Santo nas próximas semanas.",
    origin: "Mensagens nas redes sociais, segundo o Boatos.org.",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-12-13",
  checkedAt: "2026-12-13T18:20:00-03:00",
  updated: "2026-12-13",
  topic: "Clima",
  points: [
    {
      status: "verdade",
      text: "O Inmet previu tempestades no centro-sul do país entre 10 e 12 de dezembro, com chance de rajadas de vento e granizo.",
    },
    {
      status: "falso",
      text: "Não há anúncio do Inmet sobre furacão de categoria 5 no Sudeste.",
    },
    {
      status: "atencao",
      text: "F5 é grau da escala Fujita, usada para tornados. Furacões são classificados de 1 a 5 na escala Saffir-Simpson.",
    },
  ],
  sources: [
    {
      label: "Instabilidades persistem no centro-sul do Brasil, com previsão de pancadas fortes, tempestades e granizo",
      publisher: "Instituto Nacional de Meteorologia (Inmet)",
      url: "https://portal.inmet.gov.br/noticias/instabilidades-persistem-no-centro-sul-do-brasil-com-previs%C3%A3o-de-pancadas-fortes-tempestades-e-granizo-nos-pr%C3%B3ximos-dias",
      kind: "primaria",
      note: "Boletim de 9 de dezembro com avisos de tempestade para os dias 10 a 12. Não cita furacão.",
      published: "2026-12-09",
    },
    {
      label: "Tropical Cyclone Classification",
      publisher: "NOAA",
      url: "https://www.noaa.gov/jetstream/tropical/tropical-cyclone-introduction/tropical-cyclone-classification",
      kind: "referencia",
      note: "Explica a escala Saffir-Simpson: categoria 5 começa em 157 milhas por hora, cerca de 252 km/h.",
      published: "2023-10-19",
    },
    {
      label: "The Fujita Tornado Damage Scale",
      publisher: "National Weather Service",
      url: "https://www.weather.gov/iwx/climatology_fscale",
      kind: "referencia",
      note: "Mostra que a escala Fujita classifica tornados; F5 vai de 261 a 318 milhas por hora.",
    },
    {
      label: "É falso que um megafuracão de categoria 5 vá atingir São Paulo, Rio de Janeiro e Espírito Santo",
      publisher: "Boatos.org",
      url: "https://www.boatos.org/ciencia/megafuracao-f5-com-ventos-de-450-km-h-vai-atingir-sudeste-do-brasil.html",
      kind: "agencia",
      note: "Reproduz o teor das mensagens e informa que o Inmet não anunciou furacão para a região.",
      published: "2026-12-12",
    },
  ],
  timeline: [
    { date: "2026-12-09", text: "Inmet publica boletim com previsão de tempestades no centro-sul." },
    { date: "2026-12-12", text: "O Boatos.org desmente a mensagem sobre o megafuracão." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>O <a href="https://portal.inmet.gov.br/noticias/instabilidades-persistem-no-centro-sul-do-brasil-com-previs%C3%A3o-de-pancadas-fortes-tempestades-e-granizo-nos-pr%C3%B3ximos-dias" target="_blank" rel="noopener noreferrer nofollow">Inmet</a> publicou em 9 de dezembro a previsão de instabilidade no centro-sul, com pancadas fortes, tempestades e granizo. O texto lista avisos laranja e amarelo para os dias 10, 11 e 12 e não fala em furacão.</p>
    <p>A <a href="https://www.noaa.gov/jetstream/tropical/tropical-cyclone-introduction/tropical-cyclone-classification" target="_blank" rel="noopener noreferrer nofollow">NOAA</a>, agência dos Estados Unidos, classifica furacões de 1 a 5 pela velocidade do vento, na escala Saffir-Simpson. Já a <a href="https://www.weather.gov/iwx/climatology_fscale" target="_blank" rel="noopener noreferrer nofollow">escala Fujita</a>, do serviço meteorológico americano, mede tornados pelos danos que provocam. Um “furacão F5” junta as duas.</p>
    <p>Os números também não batem. A categoria 5 de furacão começa em cerca de 252 km/h, sem teto definido. O grau F5 da escala Fujita vai de 261 a 318 milhas por hora, algo entre 420 e 512 km/h, faixa em que aparece o valor de 450 km/h citado na mensagem. Esse grau se refere a tornado, um fenômeno bem menor e mais curto que um furacão.</p>
    <p>Segundo o <a href="https://www.boatos.org/ciencia/megafuracao-f5-com-ventos-de-450-km-h-vai-atingir-sudeste-do-brasil.html" target="_blank" rel="noopener noreferrer nofollow">Boatos.org</a>, o Inmet não anunciou nenhum furacão de categoria 5 para o Sudeste.</p>

    <h2>Por que o veredito é Falso</h2>
    <p>O órgão oficial de meteorologia não emitiu o alerta que a mensagem descreve, e os termos usados se contradizem. Para saber de temporais na sua cidade, consulte os avisos do Inmet e da Defesa Civil. Veja outras <a href="/checagem">checagens</a>.</p>
  `,
};
