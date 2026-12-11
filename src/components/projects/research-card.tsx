import { BookOpen } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ComplexityBadge } from "@/components/ui/complexity-badge";
import type { Locale, Project } from "@/types";

/** Presentación diferenciada para proyectos de investigación académica. */
export async function ResearchCard({ project, locale }: { project: Project; locale: Locale }) {
  const t = await getTranslations("Projects");

  return (
    <article
      aria-labelledby={`project-${project.slug}`}
      className="relative isolate overflow-hidden rounded-card border border-electric/35 bg-linear-to-br from-electric/12 via-surface to-surface p-6 shadow-card sm:p-8 lg:p-10"
    >
      <BookOpen
        aria-hidden
        className="pointer-events-none absolute -top-6 -right-6 -z-10 size-40 text-electric/[0.07]"
        strokeWidth={1}
      />

      <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-sm text-slate-blue">{project.number}</span>
            <ComplexityBadge complexity={project.complexity} kind={project.kind} />
          </div>
          <h3 id={`project-${project.slug}`} className="mt-4 text-h3 text-frost sm:text-2xl">
            <Link
              href={{ pathname: "/proyectos/[slug]", params: { slug: project.slug } }}
              className="after:absolute after:inset-0 after:z-20 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-cyan"
            >
              {project.name[locale]}
            </Link>
          </h3>
          {project.context && (
            <p className="mt-2 text-sm text-[#93b4f8]">{project.context[locale]}</p>
          )}
          <p className="mt-5 text-slate-blue">{project.description[locale]}</p>
        </div>

        <div>
          <p className="font-mono text-xs tracking-[0.16em] text-slate-blue uppercase">
            {t("researchApproach")}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.features[locale].map((item) => (
              <li
                key={item}
                className="rounded-full border border-electric/30 bg-graphite/40 px-3 py-1 text-sm text-frost"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
