import { Box, Layers } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectFilter } from "@/components/projects/project-filter";
import { ResearchCard } from "@/components/projects/research-card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { commercialProjects, researchProjects } from "@/data/projects";
import { SECTION_IDS } from "@/lib/sections";
import type { Locale } from "@/types";

const LIST_ID = "lista-proyectos";

export async function Projects({ locale }: { locale: Locale }) {
  const t = await getTranslations("Projects");
  const complexCount = commercialProjects.filter((p) => p.complexity === "complejo").length;

  return (
    <section
      id={SECTION_IDS.projects}
      aria-labelledby="projects-title"
      className="section-y border-t border-line"
    >
      <div className="container-site">
        <Reveal>
          <SectionHeading
            id="projects-title"
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
          />
        </Reveal>

        {/* Leyenda de niveles + filtro */}
        <Reveal delay={0.06}>
          <div className="mt-10 flex flex-col gap-6 border-y border-line py-6 lg:flex-row lg:items-center lg:justify-between">
            <dl className="grid gap-4 text-sm sm:grid-cols-2 lg:max-w-3xl">
              <div className="flex gap-3">
                <dt className="flex h-6 shrink-0 items-center gap-1.5 font-medium text-cyan">
                  <Layers aria-hidden className="size-4" />
                  {t("filter.complejo")}
                </dt>
                <dd className="text-slate-blue">{t("legend.complejo")}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="flex h-6 shrink-0 items-center gap-1.5 font-medium text-frost">
                  <Box aria-hidden className="size-4 text-slate-blue" />
                  {t("filter.sencillo")}
                </dt>
                <dd className="text-slate-blue">{t("legend.sencillo")}</dd>
              </div>
            </dl>
            <ProjectFilter
              listId={LIST_ID}
              labels={{
                group: t("filter.label"),
                all: t("filter.all"),
                complejo: t("filter.complejo"),
                sencillo: t("filter.sencillo"),
              }}
              counts={{
                all: commercialProjects.length,
                complejo: complexCount,
                sencillo: commercialProjects.length - complexCount,
              }}
            />
          </div>
        </Reveal>

        <ul id={LIST_ID} data-filter="all" className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {commercialProjects.map((project, i) => (
            <li
              key={project.slug}
              className={
                project.complexity === "complejo"
                  ? "in-data-[filter=sencillo]:hidden"
                  : "in-data-[filter=complejo]:hidden"
              }
            >
              <Reveal delay={0.05 * (i % 3)} className="h-full">
                <ProjectCard project={project} locale={locale} />
              </Reveal>
            </li>
          ))}
        </ul>

        {researchProjects.length > 0 && (
          <div className="mt-16">
            <h3 className="font-mono text-xs font-medium tracking-[0.16em] text-[#93b4f8] uppercase">
              {t("researchTitle")}
            </h3>
            <div className="mt-5 space-y-6">
              {researchProjects.map((project) => (
                <Reveal key={project.slug}>
                  <ResearchCard project={project} locale={locale} />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
