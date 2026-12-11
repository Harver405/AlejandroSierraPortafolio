import { ImageOff } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/cn";
import type { Locale, Project } from "@/types";

interface ProjectCoverProps {
  project: Project;
  locale: Locale;
  pendingLabel: string;
  className?: string;
  sizes?: string;
  /** Clases de proporción/alto. Por defecto 16:10. */
  aspect?: string;
  /** Imagen principal visible al cargar (detalle): sin carga diferida y con prioridad alta. */
  eager?: boolean;
}

/**
 * Imagen principal del proyecto. Mientras no haya captura real muestra un
 * espacio provisional claramente identificado (nunca una imagen genérica).
 */
export function ProjectCover({
  project,
  locale,
  pendingLabel,
  className,
  sizes,
  aspect = "aspect-[16/10]",
  eager = false,
}: ProjectCoverProps) {
  const { cover } = project;

  if (!cover.placeholder) {
    return (
      <div className={cn("relative overflow-hidden bg-surface-raised", aspect, className)}>
        <Image
          src={cover.src}
          alt={cover.alt[locale]}
          fill
          sizes={sizes ?? "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"}
          className="object-cover object-top"
          {...(eager ? { loading: "eager" as const, fetchPriority: "high" as const } : {})}
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={cover.alt[locale]}
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-graphite",
        aspect,
        className,
      )}
    >
      <div aria-hidden className="bg-grid absolute inset-0 [mask-image:none] opacity-60" />
      <span
        aria-hidden
        className="absolute -right-2 -bottom-6 font-mono text-[7rem] leading-none font-semibold text-frost/[0.04] select-none"
      >
        {project.number}
      </span>
      <span className="relative inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface/80 px-3 py-1 font-mono text-xs text-slate-blue">
        <ImageOff aria-hidden className="size-3.5" />
        {pendingLabel}
      </span>
    </div>
  );
}
