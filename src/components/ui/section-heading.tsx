import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  /** Etiqueta superior pequeña (ej. "02 — Servicios"). */
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  id?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <header
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className="font-mono text-xs font-medium tracking-[0.16em] text-cyan uppercase">
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="mt-3 text-h2 text-frost">
        {title}
      </h2>
      {description && <p className="mt-4 text-lg text-slate-blue">{description}</p>}
    </header>
  );
}
