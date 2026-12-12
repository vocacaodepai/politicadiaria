import Link from "next/link";
import { type Article, categories } from "@/lib/articles";
import { formatDate, readingTime } from "@/lib/seo";
import { ArticleCover } from "./cover/ArticleCover";

type Variant = "default" | "featured" | "horizontal" | "compact";

function categoryLabel(slug: string) {
  return categories.find((c) => c.slug === slug)?.label ?? slug;
}

function ReviewBadge({ score }: { score: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center gap-1 border border-border px-1.5 py-0.5 font-mono text-[11px] font-semibold"
      title={`Nota ${score.toFixed(1).replace(".", ",")} de 10`}
    >
      <span className="text-accent-2" aria-hidden="true">★</span>
      {score.toFixed(1).replace(".", ",")}
      <span className="sr-only"> de 10</span>
    </span>
  );
}

function Meta({ article, minutes, long = false }: { article: Article; minutes: number; long?: boolean }) {
  return (
    <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
      <time dateTime={article.date}>{formatDate(article.date, "short")}</time> · {minutes} min{long ? " de leitura" : ""}
    </p>
  );
}

/**
 * Card de artigo. Todas as variantes usam a capa padrão 16:9 (`ArticleCover`): o livro
 * inteiro no palco de produto quando há foto dele, senão a foto do tema ou a capa da marca.
 * Categoria e nota ficam no texto, nunca por cima da capa (não cobrem o livro nem cortam
 * nomes longos como "Democracia e Instituições").
 * - default: capa em cima, texto embaixo (grades)
 * - featured: capa grande à esquerda e texto ao lado (destaque)
 * - horizontal: capa à esquerda (40%) + texto (listas)
 * - compact: miniatura 16:9 + título (barra lateral)
 */
export function ArticleCard({
  article,
  variant = "default",
  priority = false,
  headingLevel = "h3",
  showExcerpt = true,
  className = "",
}: {
  article: Article;
  variant?: Variant;
  priority?: boolean;
  headingLevel?: "h2" | "h3";
  showExcerpt?: boolean;
  className?: string;
}) {
  const Heading = headingLevel;
  const href = `/artigos/${article.slug}`;
  const label = categoryLabel(article.category);
  const minutes = readingTime(article.content);
  const score = article.review?.score;
  const hasScore = typeof score === "number";

  if (variant === "compact") {
    return (
      <article className="group flex gap-3">
        <ArticleCover article={article} label={label} sizes="112px" badge={false} className="w-28 shrink-0 self-start border border-border" />
        <div className="min-w-0">
          <span className="label-mono text-accent">{label}</span>
          <Heading className="mt-0.5 line-clamp-2 font-display text-[15px] font-semibold leading-snug">
            <Link href={href} className="transition hover:text-accent">
              {article.title}
            </Link>
          </Heading>
          <p className="mt-1 font-mono text-[11px] text-muted">{minutes} min</p>
        </div>
      </article>
    );
  }

  if (variant === "horizontal" || variant === "featured") {
    const big = variant === "featured";
    return (
      <article
        className={`group grid overflow-hidden rounded-xl border border-border bg-surface card-hover ${
          big ? "md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]" : "grid-cols-[40%_1fr]"
        } ${className}`}
      >
        <ArticleCover
          article={article}
          label={label}
          priority={priority}
          sizes={big ? "(max-width: 768px) 100vw, 55vw" : "(max-width: 1024px) 40vw, 240px"}
          badge={big}
          className="self-start"
        />
        <div className={`flex flex-col justify-center gap-1.5 ${big ? "p-5 sm:p-8" : "p-4"}`}>
          <div className="flex items-center gap-2">
            <span className="label-mono text-accent">{label}</span>
            {hasScore && <ReviewBadge score={score} />}
          </div>
          <Heading
            className={`font-display font-semibold leading-snug ${
              big ? "text-2xl font-bold tracking-tight sm:text-3xl" : "line-clamp-3 text-base"
            }`}
          >
            <Link href={href} className="transition group-hover:text-accent">
              {article.title}
            </Link>
          </Heading>
          {big && showExcerpt && <p className="line-clamp-3 text-sm leading-relaxed text-muted sm:text-base">{article.excerpt}</p>}
          <Meta article={article} minutes={minutes} long={big} />
        </div>
      </article>
    );
  }

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-xl border border-border bg-surface card-hover ${className}`}
      data-review-tool={article.review?.tool}
    >
      <ArticleCover
        article={article}
        label={label}
        priority={priority}
        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 300px"
        className="border-b border-border"
      />
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="label-mono truncate text-accent">{label}</span>
          {hasScore && <ReviewBadge score={score} />}
        </div>
        <Heading className="line-clamp-3 font-display text-lg font-semibold leading-snug tracking-tight">
          <Link href={href} className="transition group-hover:text-accent">
            {article.title}
          </Link>
        </Heading>
        {showExcerpt && <p className="line-clamp-2 text-sm leading-relaxed text-muted">{article.excerpt}</p>}
        <div className="mt-auto pt-1">
          <Meta article={article} minutes={minutes} />
        </div>
      </div>
    </article>
  );
}
