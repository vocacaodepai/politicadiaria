"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { ProductImage } from "@/lib/types";

/**
 * Capa padrão de produto (hoje, os livros das resenhas). O produto aparece INTEIRO,
 * sem corte: fica de pé no centro de um "palco" igual para todos (papel claro com luz
 * suave no tema claro, grafite no escuro), com sombra de contato no chão. O quadro tem a
 * mesma proporção das outras capas do site (16:9 por padrão), então cartões de livro e
 * de notícia se alinham na mesma grade.
 *
 * Regra do dono (25/10/2026): a foto do produto é só referenciada do CDN e aparece sempre
 * dentro do link de afiliado. Por isso o quadro inteiro é o link para a Amazon, com o selo
 * "Amazon ↗" visível para o leitor saber para onde vai. Se a imagem falhar, mostra
 * `fallback` (a capa por foto/marca) no lugar, nunca um bloco quebrado.
 */
export function ProductCover({
  image,
  href,
  fallback = null,
  priority = false,
  sizes,
  ratio = "video",
  badge = true,
  className = "",
}: {
  image: ProductImage;
  href: string;
  fallback?: ReactNode;
  priority?: boolean;
  sizes?: string;
  /** Proporção do quadro: 16:9 (padrão das capas) ou 4:3 (abertura da resenha). */
  ratio?: "video" | "4/3";
  /** Mostra o selo "Amazon ↗" no canto. */
  badge?: boolean;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) return <>{fallback}</>;

  return (
    <a
      href={href}
      target="_blank"
      rel="sponsored noopener noreferrer"
      aria-label={`${image.alt} (abre a página do livro na Amazon)`}
      className={`product-cover group/pc relative isolate flex items-end justify-center overflow-hidden ${
        ratio === "4/3" ? "aspect-[4/3]" : "aspect-video"
      } ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={ref}
        src={image.url}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="product-cover-img relative mb-[6%] h-[82%] w-auto max-w-[82%] object-contain transition duration-300 group-hover/pc:-translate-y-0.5"
      />
      {badge && (
        <span className="absolute bottom-2 right-2 bg-ink/80 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-white">
          Amazon <span aria-hidden="true">↗</span>
        </span>
      )}
    </a>
  );
}
