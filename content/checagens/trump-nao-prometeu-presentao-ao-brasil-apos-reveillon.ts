import type { FactCheck } from "@/lib/types";

export const checagem: FactCheck = {
  slug: "trump-nao-prometeu-presentao-ao-brasil-apos-reveillon",
  title: "É falso que Trump prometeu um “presentão” ao Brasil após o Réveillon",
  summary:
    "Posts atribuem ao governo americano a promessa de um “presentão” aos brasileiros depois do Réveillon. Aos Fatos e Lupa não acharam registro de declaração.",
  author: "Equipe Política Diária",
  verdict: "falso",
  quick:
    "Falso. Não há pronunciamento, postagem nem comunicado de Donald Trump ou do governo dos EUA com essa promessa, e a imagem atribui o texto à BBC sem que a emissora tenha publicado algo do tipo.",
  claim: {
    text: "O governo americano teria dito que os brasileiros terão um “presentão” após o Réveillon, em fala atribuída a Donald Trump.",
    origin: "Imagem com charge de Lula e ministros do STF, que circulou no Instagram e em outras redes da Meta e cita a BBC News como fonte, segundo Aos Fatos e Lupa.",
    firstSeen: "2026-12-14",
    attribution: "Publicações em redes sociais",
  },
  date: "2026-12-15",
  checkedAt: "2026-12-15T18:17:00-03:00",
  updated: "2026-12-15",
  topic: "Mundo",
  points: [
    {
      status: "falso",
      text: "Segundo o Aos Fatos e a Lupa, não há declaração, postagem ou comunicado de Trump, da Casa Branca ou do Departamento de Estado prometendo um presente ao Brasil.",
    },
    {
      status: "falso",
      text: "A imagem credita o texto à BBC News, mas as duas agências não encontraram reportagem da emissora nem de outro veículo sobre o suposto anúncio.",
    },
    {
      status: "atencao",
      text: "Os posts citam um encontro de Trump com Flávio Bolsonaro em dezembro. Segundo a Lupa, não há registro dele nos canais oficiais nem na imprensa; o último relatado foi em maio de 2026.",
    },
  ],
  sources: [
    {
      label: "Trump não disse que Brasil vai receber “presentão” após Ano Novo",
      publisher: "Aos Fatos",
      url: "https://www.aosfatos.org/noticias/trump-brasil-presentao-ano-novo/",
      kind: "agencia",
      note: "Analisou as redes de Trump e os sites da Casa Branca e do Departamento de Estado, sem achar o pronunciamento. Registra ao menos 149,3 mil interações nos posts.",
      published: "2026-12-14",
    },
    {
      label: "É falso que Trump prometeu “presentão” ao Brasil no Ano Novo",
      publisher: "Agência Lupa",
      url: "https://www.agencialupa.org/verificacao/2026/12/15/e-falso-que-trump-prometeu-presentao-ao-brasil-no-ano-novo/",
      kind: "agencia",
      note: "Não achou publicação oficial sobre o tema nem reportagem da BBC. Cita mais de 136 mil curtidas na imagem e não encontrou registro do encontro de dezembro com Flávio Bolsonaro.",
      published: "2026-12-15",
    },
  ],
  timeline: [
    { date: "2026-12-14", text: "O Aos Fatos publica a checagem da imagem sobre o “presentão” após o Réveillon." },
    { date: "2026-12-15", text: "A Lupa publica checagem com a mesma conclusão: falta registro oficial da promessa." },
  ],
  content: `
    <h2>O que as fontes dizem</h2>
    <p>O <a href="https://www.aosfatos.org/noticias/trump-brasil-presentao-ano-novo/" target="_blank" rel="noopener noreferrer nofollow">Aos Fatos</a> informa que a imagem traz a frase “governo americano diz que brasileiros terão um presentão após o Réveillon”, ao lado de uma charge de Lula e de três ministros do STF correndo de um drone. O crédito é da BBC News. Até a tarde de segunda-feira (14), os posts somavam ao menos 149,3 mil interações, segundo a agência. A checagem olhou as contas de Trump em redes sociais e os sites da Casa Branca e do Departamento de Estado, e não achou pronunciamento nem postagem com esse teor.</p>
    <p>A <a href="https://www.agencialupa.org/verificacao/2026/12/15/e-falso-que-trump-prometeu-presentao-ao-brasil-no-ano-novo/" target="_blank" rel="noopener noreferrer nofollow">Lupa</a> chegou à mesma conclusão. Segundo a agência, a postagem mais recente de Trump que menciona o Brasil trata da reunião com Lula em maio de 2026, e a BBC não publicou reportagem sobre o suposto anúncio. A Lupa também não achou registro do encontro com Flávio Bolsonaro que os posts situam em 9 de dezembro.</p>

    <h2>Por que o veredito é Falso</h2>
    <p>A frase é apresentada como fala do governo americano, mas nenhuma das duas agências encontrou documento, vídeo ou postagem que a sustente. O texto também não explica o que seria o “presente”, e a atribuição à BBC não se confirma. Sem fonte primária e com duas checagens independentes que não acharam o registro, o fato central é contrariado.</p>
    <p>Boatos desse tipo costumam aproveitar datas de expectativa política. Veja outras <a href="/checagem">checagens</a> do site sobre publicações atribuídas a Trump.</p>
  `,
};
