import { getPexelsImage } from "@/lib/pexels";
import { getPixabayImage } from "@/lib/pixabay";
import { getWikimediaImage } from "@/lib/wikimedia";
import { getGoogleCseWikimediaImage } from "@/lib/google-cse";
import { BrandCover } from "@/components/cover/BrandCover";
import { CoverImg } from "@/components/cover/CoverImg";

export type CoverOverride = { url: string; width: number; height: number; credit: string; creditUrl: string };

/**
 * Cascata de imagem de capa: foto real licenciada antes de banco de imagem
 * genérico. Pessoas, empresas e produtos reais citados no texto (ex.: Elon
 * Musk, logo de uma empresa) merecem foto real, nunca uma ilustração
 * genérica de banco de imagem — por isso o Wikimedia Commons (fotos sob
 * Creative Commons/domínio público, com crédito) vem antes do Pexels/
 * Pixabay. A Google Custom Search entra só como localizador dentro do
 * próprio Wikimedia Commons quando a busca direta não acha nada com essa
 * frase; nunca baixa imagem de outro domínio ou de resultado de busca
 * genérico. Pexels/Pixabay seguem como último recurso, para temas
 * abstratos sem pessoa/empresa real identificável.
 */
// "Dario Amodei portrait", "OpenAI logo": aponta pra uma pessoa ou empresa
// real específica. Pexels/Pixabay não sabem quem é essa pessoa/empresa —
// fazem busca por palavra-chave solta e podem devolver qualquer foto com
// "portrait" ou "logo" na tag (já aconteceu de vir foto de gato pra "Dario
// Amodei portrait"). Por isso, sem achado no Wikimedia/CSE pra esse tipo de
// busca, não cai no banco de imagem genérico: fica no gradiente de
// fallback, que é neutro, em vez de uma foto sem nenhuma relação com o fato.
function isNamedEntityQuery(query: string): boolean {
  return /\b(portrait|logo)$/i.test(query.trim());
}

async function resolveCoverPhoto(query: string, seed: number, override?: CoverOverride) {
  if (override) return override;

  const wikimedia = (await getWikimediaImage(query, seed)) ?? (await getGoogleCseWikimediaImage(query, seed));
  if (wikimedia) return wikimedia;
  if (isNamedEntityQuery(query)) return null;

  return (await getPexelsImage(query, seed)) ?? (await getPixabayImage(query, seed));
}

/**
 * Capa padrão do site: um quadro 16:9 (`ratio="video"`, o padrão) com a foto cortada
 * para preencher. Cascata: Wikimedia Commons → Google CSE (restrito ao Wikimedia) →
 * Pexels → Pixabay → capa da marca (`BrandCover`). A foto vem em miniaturas de tamanho
 * padrão com `srcSet`, sempre com width/height (sem salto de layout) e crédito visível.
 * Se a foto falhar no navegador, o `CoverImg` troca pela capa da marca.
 * `priority` marca a imagem principal da página (LCP).
 *
 * Produto (livro) não passa por aqui: usa `ProductCover`, que mostra o produto inteiro
 * no mesmo quadro (ver `components/cover/ArticleCover.tsx`).
 */
export async function CoverImage({
  query,
  seed,
  alt,
  className = "",
  priority = false,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  showCredit = true,
  creditPlacement = "overlay",
  label,
  title,
  override,
  ratio = "video",
  missing = "brand",
}: {
  /** Frase de busca da foto. Sem ela, a capa da marca. */
  query?: string;
  seed: number;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
  showCredit?: boolean;
  /** Crédito sobre a foto (cards) ou abaixo dela (página de artigo, para não parecer anúncio). */
  creditPlacement?: "overlay" | "below";
  /** Rótulo pequeno da capa da marca (tópico, categoria, ano). */
  label?: string;
  /** Título impresso na capa da marca quando não há foto (só em capas grandes). */
  title?: string;
  /** Foto escolhida à mão (self-hosted), no lugar da busca. */
  override?: CoverOverride;
  /** "video" = quadro 16:9 padrão; "free" = o tamanho vem do `className` (destaque de altura livre). */
  ratio?: "video" | "free";
  /** Sem foto: "brand" mostra a capa da marca; "hide" não mostra nada (abertura de página). */
  missing?: "brand" | "hide";
}) {
  const photo = query || override ? await resolveCoverPhoto(query ?? "", seed, override) : null;
  const frame = ratio === "video" ? "aspect-video" : "";

  if (!photo) {
    if (missing === "hide") return null;
    return <BrandCover seed={seed} label={label} title={title} className={`${frame} ${className}`} />;
  }

  const img = (
    <CoverImg
      src={photo.url}
      srcSet={"srcSet" in photo ? photo.srcSet : undefined}
      sizes={sizes}
      alt={alt}
      width={photo.width}
      height={photo.height}
      priority={priority}
      seed={seed}
      label={label}
      title={title}
    />
  );
  const creditText = override ? `Foto: ${override.credit}` : `Foto: ${(photo as { photographer: string; source: string }).photographer} / ${(photo as { photographer: string; source: string }).source}`;
  const creditHref = override ? override.creditUrl : (photo as { photographerUrl: string }).photographerUrl;
  const credit = showCredit ? (
    <a
      href={creditHref}
      target="_blank"
      rel="noopener noreferrer nofollow"
      className={
        creditPlacement === "below"
          ? "mt-2 block text-[11px] text-muted transition hover:text-foreground"
          : "absolute bottom-1.5 right-2 bg-ink/60 px-1.5 py-0.5 text-[10px] text-white/80 backdrop-blur-sm transition hover:text-white"
      }
    >
      {creditText}
    </a>
  ) : null;

  if (creditPlacement === "below") {
    return (
      <figure className={className}>
        <div className="relative aspect-video w-full overflow-hidden border border-border bg-surface-2">{img}</div>
        {credit && <figcaption>{credit}</figcaption>}
      </figure>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-surface-2 ${frame} ${className}`}>
      {img}
      {credit}
    </div>
  );
}

/** Só a URL da foto (para JSON-LD e Open Graph), sem renderizar nada. */
export async function getCoverPhoto(query: string, seed: number, override?: CoverOverride) {
  return resolveCoverPhoto(query, seed, override);
}
