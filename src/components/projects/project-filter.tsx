"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

type Filter = "all" | "complejo" | "sencillo";

interface ProjectFilterProps {
  /** id de la lista de proyectos a filtrar (recibe data-filter). */
  listId: string;
  labels: Record<Filter, string> & { group: string };
  counts: Record<Filter, number>;
}

/**
 * Filtro por complejidad. Las tarjetas se renderizan en el servidor;
 * este componente solo cambia `data-filter` en la lista y el CSS oculta las que no aplican.
 */
export function ProjectFilter({ listId, labels, counts }: ProjectFilterProps) {
  const [active, setActive] = useState<Filter>("all");

  function select(next: Filter) {
    setActive(next);
    document.getElementById(listId)?.setAttribute("data-filter", next);
  }

  const options: Filter[] = ["all", "complejo", "sencillo"];

  return (
    <div role="group" aria-label={labels.group} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const isActive = option === active;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={isActive}
            aria-controls={listId}
            onClick={() => select(option)}
            className={cn(
              "inline-flex h-9 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-200",
              isActive
                ? "border-cyan/50 bg-cyan/10 text-frost"
                : "border-line-strong text-slate-blue hover:border-slate-blue/50 hover:text-frost",
            )}
          >
            {labels[option]}
            <span className={cn("font-mono text-xs", isActive ? "text-cyan" : "text-slate-blue")}>
              {counts[option]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
