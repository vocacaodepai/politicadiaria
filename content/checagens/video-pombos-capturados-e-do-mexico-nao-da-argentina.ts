import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "video-pombos-capturados-e-do-mexico-nao-da-argentina",
  title: "Vídeo de pombos capturados é do México, não da Argentina",
  summary:
    "Cena usada para dizer que argentinos caçam pombos para comer foi gravada em Guanajuato, no México. A finalidade da captura é desconhecida.",
  author: "Equipe Política Diária",
  verdict: "fora-de-contexto",
  quick:
    "Fora de contexto. O vídeo é real, mas foi gravado no centro de Guanajuato, no México, e circula desde 28 de novembro, segundo a Lupa e o Aos Fatos.",
  claim: {
    text: "Um vídeo de dois homens capturando pombos com uma rede mostraria argentinos buscando comida, sinal de que a carne de pombo se tornou comum no governo de Javier Milei.",
    origin: "Posts em Facebook, Instagram, X, TikTok e Threads. O Aos Fatos contou ao menos 802 mil visualizações no Instagram e no TikTok até 8 de dezembro.",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-12-14",
  checkedAt: "2026-12-14T09:19:00-03:00",
  updated: "2026-12-14",
  topic: "Mundo",
  points: [
    {
      status: "verdade",
      text: "A captura aconteceu. O vídeo mostra dois homens com uma rede de pesca em uma rua subterrânea perto do Jardín de la Unión, em Guanajuato.",
    },
    {
      status: "falso",
      text: "A gravação não é da Argentina. Lupa e Aos Fatos localizaram o mesmo lugar no México.",
    },
    {
      status: "atencao",
      text: "Há um açougue em Alem, na província argentina de Misiones, que vende filhotes de pombo criados para consumo. Isso não mostra que o hábito se espalhou pelo país.",
    },
    {
      status: "atencao",
      text: "Quem são os homens e o que fariam com as aves não foi informado.",
    },
  ],
  sources: [
    {
      label: "Vídeo de captura de pombos na rua foi gravado no México, não na Argentina",
      publisher: "Aos Fatos",
      url: "https://www.aosfatos.org/noticias/video-captura-pombos-mexico-argentina/",
      kind: "agencia",
      note: "Localiza a cena em Guanajuato por busca reversa e comparação com o Google Street View.",
      published: "2026-12-08",
    },
    {
      label: "Vídeo gravado no México é usado para sugerir consumo de pombos na Argentina",
      publisher: "Lupa",
      url: "https://www.agencialupa.org/verificacao/2026/12/04/video-gravado-no-mexico-e-usado-para-sugerir-consumo-de-pombos-na-argentina/",
      kind: "agencia",
      note: "Confirma o local e explica o caso do açougue de Misiones citado pela agência argentina Chequeado.",
      published: "2026-12-04",
    },
    {
      label: "Captan a sujetos cazando palomas en Guanajuato",
      publisher: "UnoTV",
      url: "https://www.unotv.com/estados/guanajuato/guanajuato-otros-estados-captan-personas-capturando-palomas-video/",
      kind: "imprensa",
      note: "Noticiou o vídeo no México em 30 de novembro, antes de ele ser ligado à Argentina nas checagens.",
      published: "2026-11-30",
    },
  ],
  timeline: [
    { date: "2026-11-28", text: "O vídeo começa a circular e é noticiado por veículos mexicanos." },
    { date: "2026-11-30", text: "A UnoTV publica a reportagem sobre a captura em Guanajuato." },
    { date: "2026-12-04", text: "A Lupa desmente a versão que situa a cena na Argentina." },
    { date: "2026-12-08", text: "O Aos Fatos publica sua checagem." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>Lupa e <a href="https://www.aosfatos.org/noticias/video-captura-pombos-mexico-argentina/" target="_blank" rel="noopener noreferrer nofollow">Aos Fatos</a> chegaram à cidade de Guanajuato por busca reversa de imagens. A emissora <a href="https://www.unotv.com/estados/guanajuato/guanajuato-otros-estados-captan-personas-capturando-palomas-video/" target="_blank" rel="noopener noreferrer nofollow">UnoTV</a> noticiou a cena em 30 de novembro e contou que moradores e grupos de proteção animal cobraram providências das autoridades.</p>
    <p>A história do consumo na Argentina ganhou força com uma reportagem da Crónica TV sobre um açougue de Alem. Segundo a <a href="https://www.agencialupa.org/verificacao/2026/12/04/video-gravado-no-mexico-e-usado-para-sugerir-consumo-de-pombos-na-argentina/" target="_blank" rel="noopener noreferrer nofollow">Lupa</a>, com base em dados citados pelo Chequeado, dois filhotes de pombo custavam ali 4.999 pesos, mais que o preço médio do quilo de frango em outubro, de 4.734,20 pesos. As aves são criadas para esse fim.</p>

    <h2>Por que o veredito é Fora de contexto</h2>
    <p>As imagens são verdadeiras, mas o país é outro. Os posts juntam uma cena mexicana a uma venda pontual em Misiones para sugerir que argentinos caçam pombos nas ruas por causa da crise, e as fontes não sustentam essa ligação. Leia outras <a href="/checagem">checagens</a>.</p>
  `,
};
