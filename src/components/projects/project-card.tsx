import { ArrowUpRight, Lock } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { ComplexityBadge } from "@/components/ui/complexity-badge";
import { cn } from "@/lib/cn";
import type { Locale, Project } from "@/types";
import { ProjectCover } from "./project-cover";

const MAX_STACK = 5;

/** Estados que se muestran. "por-confirmar" no se muestra para no publicar datos sin validar. */
const VISIBLE_STATUS = [
  "en-desarrollo",
  "listo-lanzamiento",
  "en-lanzamiento",
  "en-produccion",
  "finalizado",
] as const;
type VisibleStatus = (typeof VISIBLE_STATUS)[number];

export async function ProjectCard({ project, locale }: { project: Project; locale: Locale }) {
  const t = await getTranslations("Projects");
  const isComplex = project.complexity === "complejo";
  const stack = project.stack.slice(0, MAX_STACK);
  const hidden = project.stack.length - stack.length;
  const status = VISIBLE_STATUS.includes(project.status as VisibleStatus)
    ? (project.status as VisibleStatus)
    : null;

  // Por ahora las tarjetas no llevan a la página de detalle: si hay enlace público se abre
  // el sitio del proyecto; si no, se indica que la demo es reservada.
  const url = project.demoUrl;

  return (
    <article
      aria-labelledby={`project-${project.slug}`}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-card border bg-surface shadow-card",
        isComplex ? "border-cyan/25" : "border-line",
        url &&
          cn(
            "transition-[border-color,transform] duration-300 ease-out-soft hover:-translate-y-0.5",
            isComplex ? "hover:border-cyan/50" : "hover:border-line-strong",
          ),
      )}
    >
      {/* Franja superior: cian en desarrollos complejos, neutra en sencillos */}
      <span
        aria-hidden
        className={cn("absolute inset-x-0 top-0 z-10 h-0.5", isComplex ? "bg-cyan" : "bg-line-strong")}
      />

      <ProjectCover project={project} locale={locale} pendingLabel={t("screenshotPending")} />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-sm text-slate-blue">{project.number}</span>
          <ComplexityBadge complexity={project.complexity} kind={project.kind} />
        </div>

        <h3 id={`project-${project.slug}`} className="mt-4 text-h3 text-frost">
          {url ? (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="after:absolute after:inset-0 after:z-20 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-cyan"
            >
              {project.name[locale]}
              <span className="sr-only"> ({t("opensNewTab")})</span>
            </a>
          ) : (
            project.name[locale]
          )}
        </h3>
        <p className="mt-1 text-sm text-cyan">
          {project.category[locale]}
          {project.context && <span className="text-slate-blue"> · {project.context[locale]}</span>}
        </p>

        <p className="mt-4 line-clamp-4 text-sm text-slate-blue">{project.description[locale]}</p>

        <div className="mt-auto pt-6">
          {stack.length > 0 && (
            <ul className="flex flex-wrap gap-1.5">
              {stack.map((tech) => (
                <li key={tech}>
                  <Badge>{tech}</Badge>
                </li>
              ))}
              {hidden > 0 && (
                <li>
                  <Badge>{t("more", { count: hidden })}</Badge>
                </li>
              )}
            </ul>
          )}

          <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4 text-xs text-slate-blue">
            {status ? (
              <span className="inline-flex items-center gap-1.5">
                <span
                  aria-hidden
                  className={cn(
                    "size-1.5 rounded-full",
                    status === "en-produccion" || status === "finalizado" ? "bg-cyan" : "bg-electric",
                  )}
                />
                {t(`status.${status}`)}
              </span>
            ) : (
              <span />
            )}
            {url ? (
              <span className="inline-flex items-center gap-1 font-medium text-cyan">
                {t("viewSite")}
                <ArrowUpRight
                  aria-hidden
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-right">
                <Lock aria-hidden className="size-3.5 shrink-0" />
                {t("private")}
              </span>
            )}
          </div>
          {!url && <p className="mt-2 text-right text-xs text-slate-blue/80">{t("privateNote")}</p>}
        </div>
      </div>
    </article>
  );
}
