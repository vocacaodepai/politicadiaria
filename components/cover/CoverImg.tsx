"use client";

import { useEffect, useRef, useState } from "react";
import { BrandCover } from "./BrandCover";

/**
 * A foto da capa. Se ela não carregar (link do Wikimedia/Pexels fora do ar, bloqueio,
 * rede), troca pela capa da marca em vez de mostrar o ícone de imagem quebrada.
 */
export function CoverImg({
  src,
  srcSet,
  sizes,
  alt,
  width,
  height,
  priority = false,
  seed,
  label,
  title,
}: {
  src: string;
  srcSet?: string;
  sizes?: string;
  alt: string;
  width: number;
  height: number;
  priority?: boolean;
  seed: number;
  label?: string;
  title?: string;
}) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  // O erro pode acontecer antes da hidratação: confere o estado do <img> ao montar.
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);

  if (failed) return <BrandCover seed={seed} label={label} title={title} className="absolute inset-0 h-full w-full" />;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding={priority ? "sync" : "async"}
      onError={() => setFailed(true)}
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}
