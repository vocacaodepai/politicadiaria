// Capa padrão da marca: entra quando não há foto (notícia sem imageQuery, busca sem
// resultado, foto que não carregou). Sem "use client" e sem hooks: serve tanto no
// servidor quanto dentro de componentes do cliente.

const GLOWS = ["#1D4ED8", "#A16207", "#3B82F6", "#0E7490", "#B45309", "#4F46E5"];

/**
 * Fundo tinta com grade fina e um brilho na cor da seção, o nome do jornal e o rótulo
 * (tópico, categoria ou ano). Em tamanhos maiores mostra também o título, para a capa
 * não ficar vazia. Os tamanhos de letra acompanham a largura da capa (container query),
 * então a mesma capa funciona na miniatura de 96 px e no destaque da home.
 */
export function BrandCover({
  seed,
  label,
  title,
  className = "",
}: {
  seed: number;
  label?: string;
  title?: string;
  className?: string;
}) {
  const glow = GLOWS[Math.abs(seed) % GLOWS.length];
  return (
    <div
      aria-hidden="true"
      className={`brand-cover @container relative isolate overflow-hidden text-white ${className}`}
      style={{ ["--glow" as string]: glow }}
    >
      <div className="relative flex h-full flex-col justify-between p-[6cqw]">
        <span className="hidden font-display text-[6.2cqw] font-bold leading-none tracking-tight @[180px]:block">
          Política Diária
        </span>
        <span className="absolute inset-0 grid place-items-center font-display text-[22cqw] font-bold leading-none tracking-tight @[180px]:hidden">
          PD
        </span>
        {title && (
          <span className="hidden font-display text-[6cqw] font-semibold leading-[1.15] tracking-tight text-white/90 @[300px]:line-clamp-3">
            {title}
          </span>
        )}
        {label && (
          <span className="hidden text-[3.4cqw] font-semibold uppercase tracking-[0.16em] text-white/70 @[180px]:block">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
