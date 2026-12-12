import Link from "next/link";
import type { Article } from "@/lib/articles";
import { CoverImage } from "@/components/CoverImage";
import { productHref } from "@/lib/review";
import { ProductCover } from "./ProductCover";

/**
 * Capa de um artigo em qualquer lista do site, sempre no quadro padrão 16:9:
 * - resenha com foto do livro → `ProductCover` (livro inteiro, link de afiliado);
 * - sem foto do livro, ou se ela falhar → foto do tema (`CoverImage`) com link para a resenha;
 * - sem foto nenhuma → capa da marca.
 */
export function ArticleCover({
  article,
  label,
  priority = false,
  sizes,
  badge = true,
  className = "",
}: {
  article: Article;
  label?: string;
  priority?: boolean;
  sizes?: string;
  badge?: boolean;
  className?: string;
}) {
  const photo = (
    <Link href={`/artigos/${article.slug}`} tabIndex={-1} aria-hidden="true" className={`block ${className}`}>
      <CoverImage
        query={article.imageQuery}
        seed={article.seed}
        alt=""
        priority={priority}
        sizes={sizes}
        showCredit={false}
        label={label}
        title={article.title}
        override={article.coverImage}
      />
    </Link>
  );
  const review = article.review;
  if (!review?.productImage) return photo;
  return (
    <ProductCover
      image={review.productImage}
      href={productHref(review)}
      fallback={photo}
      priority={priority}
      sizes={sizes}
      badge={badge}
      className={className}
    />
  );
}
