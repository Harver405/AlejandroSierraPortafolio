import {
  ArrowLeft,
  ArrowRight,
  Check,
  ExternalLink,
  FileQuestion,
  FolderGit2,
  ImageOff,
} from "lucide-react";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { ButtonAnchor } from "@/components/ui/button";
import { ComplexityBadge } from "@/components/ui/complexity-badge";
import { Reveal } from "@/components/ui/reveal";
import { getAdjacentProjects } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { SECTION_IDS } from "@/lib/sections";
import type { Locale, Project } from "@/types";
import { ProjectCover } from "./project-cover";

/** Bloque de contenido con título. */
function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="border-t border-line pt-8">
      <h2 id={id} className="text-h3 text-frost">
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

/** Marcador visible cuando falta información (nunca se inventa contenido). */
function Pending({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 rounded-control border border-dashed border-line-strong px-4 py-3 text-sm text-slate-blue">
      <FileQuestion aria-hidden className="size-4 shrink-0" />
      {children}
    </p>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-slate-blue">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden className="mt-2.5 h-px w-3 shrink-0 bg-cyan" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export async function ProjectDetail({ project, locale }: { project: Project; locale: Locale }) {
  const t = await getTranslations("ProjectDetail");
  const tp = await getTranslations("Projects");
  const tc = await getTranslations("Complexity");
  const isResearch = project.kind === "investigacion";
  const { prev, next } = getAdjacentProjects(project.slug);

  const statusLabel =
    project.status === "por-confirmar" ? t("statusPending") : tp(`status.${project.status}`);
  const levelLabel = isResearch ? tc("investigacion") : tc(project.complexity);

  return (
    <article className="relative">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[26rem]" />

      <div className="container-site relative pt-10 pb-20 lg:pt-14 lg:pb-28">
        <Link
          href={{ pathname: "/", hash: SECTION_IDS.projects }}
          className="inline-flex items-center gap-2 text-sm text-slate-blue transition-colors hover:text-frost"
        >
          <ArrowLeft aria-hidden className="size-4" />
          {t("back")}
        </Link>

        {/* 1. Portada */}
        <header className="mt-8 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-sm text-slate-blue">{project.number}</span>
            <ComplexityBadge complexity={project.complexity} kind={project.kind} />
          </div>
          <h1 className="mt-5 text-h2 text-frost">{project.name[locale]}</h1>
          <p className="mt-3 text-cyan">
            {project.category[locale]}
            {project.context && <span className="text-slate-blue"> · {project.context[locale]}</span>}
          </p>
        </header>

        {!isResearch && (
          <Reveal onMount delay={0.05}>
            <div
              className={cn(
                "mt-10 overflow-hidden rounded-card border",
                project.complexity === "complejo" ? "border-cyan/25" : "border-line",
              )}
            >
              <ProjectCover
                project={project}
                locale={locale}
                pendingLabel={tp("screenshotPending")}
                sizes="(min-width: 1152px) 1152px, 100vw"
                aspect={project.cover.placeholder ? "h-40 sm:h-52" : "aspect-[21/9]"}
                eager
              />
            </div>
          </Reveal>
        )}

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-16">
          {/* Contenido principal */}
          <div className="min-w-0 space-y-10">
            <Block id="overview" title={t("overview")}>
              <p className="text-lg text-slate-blue">{project.description[locale]}</p>
            </Block>

            {!isResearch && (
              <>
                <Block id="problem" title={t("problem")}>
                  {project.problem ? (
                    <p className="text-slate-blue">{project.problem[locale]}</p>
                  ) : (
                    <Pending>{t("pending")}</Pending>
                  )}
                </Block>

                <Block id="solution" title={t("solution")}>
                  {project.solution ? (
                    <p className="text-slate-blue">{project.solution[locale]}</p>
                  ) : (
                    <Pending>{t("pending")}</Pending>
                  )}
                </Block>
              </>
            )}

            <Block id="features" title={isResearch ? t("approaches") : t("features")}>
              <ul className="grid gap-3 sm:grid-cols-2">
                {project.features[locale].map((feature) => (
                  <li
                    key={feature}
                    className="flex gap-3 rounded-control border border-line bg-surface px-4 py-3 text-sm text-frost"
                  >
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-cyan" />
                    {feature}
                  </li>
                ))}
              </ul>
            </Block>

            {project.stack.length > 0 && (
              <Block id="technologies" title={t("technologies")}>
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li key={tech}>
                      <Badge tone="cyan" className="px-3 py-1 text-sm">
                        {tech}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </Block>
            )}

            {!isResearch && (
              <Block id="screenshots" title={t("screenshots")}>
                {project.gallery.length > 0 ? (
                  <ul className="grid gap-4 sm:grid-cols-2">
                    {project.gallery.map((img) => (
                      <li
                        key={img.src}
                        className="relative aspect-[16/10] overflow-hidden rounded-control border border-line bg-surface"
                      >
                        <Image
                          src={img.src}
                          alt={img.alt[locale]}
                          fill
                          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                          className="object-cover"
                        />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {[0, 1].map((i) => (
                      <div
                        key={i}
                        aria-hidden
                        className="flex aspect-[16/10] items-center justify-center rounded-control border border-dashed border-line-strong bg-graphite"
                      >
                        <ImageOff className="size-6 text-slate-blue/60" />
                      </div>
                    ))}
                    <p className="text-sm text-slate-blue sm:col-span-2">{t("screenshotsPending")}</p>
                  </div>
                )}
              </Block>
            )}

            {!isResearch && (
              <Block id="architecture" title={t("architecture")}>
                {project.architecture ? (
                  <BulletList items={project.architecture[locale]} />
                ) : (
                  <Pending>{t("pending")}</Pending>
                )}
              </Block>
            )}

            <Block id="learnings" title={t("learnings")}>
              {project.learnings ? (
                <BulletList items={project.learnings[locale]} />
              ) : (
                <Pending>{t("pending")}</Pending>
              )}
            </Block>
          </div>

          {/* Ficha lateral */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-card border border-line bg-surface p-6 shadow-card">
              <h2 className="text-sm font-semibold tracking-wide text-slate-blue uppercase">
                {t("facts")}
              </h2>
              <dl className="mt-5 space-y-4 text-sm">
                <div>
                  <dt className="text-slate-blue">{t("category")}</dt>
                  <dd className="mt-0.5 text-frost">{project.category[locale]}</dd>
                </div>
                {project.context && (
                  <div>
                    <dt className="text-slate-blue">{t("context")}</dt>
                    <dd className="mt-0.5 text-frost">{project.context[locale]}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-slate-blue">{t("level")}</dt>
                  <dd className="mt-0.5 text-frost">{levelLabel}</dd>
                </div>
                <div>
                  <dt className="text-slate-blue">{t("status")}</dt>
                  <dd className="mt-0.5 text-frost">{statusLabel}</dd>
                </div>
              </dl>

              {(project.demoUrl || project.repoUrl) && (
                <div className="mt-6 flex flex-col gap-2 border-t border-line pt-6">
                  {project.demoUrl && (
                    <ButtonAnchor href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                      {t("demo")}
                      <ExternalLink aria-hidden className="size-4" />
                    </ButtonAnchor>
                  )}
                  {project.repoUrl && (
                    <ButtonAnchor
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="secondary"
                    >
                      <FolderGit2 aria-hidden className="size-4" />
                      {t("repo")}
                    </ButtonAnchor>
                  )}
                </div>
              )}
            </div>

            {!isResearch && (
              <div className="mt-5 rounded-card border border-electric/40 bg-linear-to-br from-electric/15 to-surface p-6">
                <p className="text-h3 text-frost">{t("ctaTitle")}</p>
                <p className="mt-2 text-sm text-slate-blue">{t("ctaText")}</p>
                <Link
                  href={{ pathname: "/", hash: SECTION_IDS.contact }}
                  className="mt-5 inline-flex h-10 items-center gap-2 rounded-control bg-electric px-4 text-sm font-medium text-frost transition-colors hover:bg-electric-hover"
                >
                  {t("ctaButton")}
                  <ArrowRight aria-hidden className="size-4" />
                </Link>
              </div>
            )}
          </aside>
        </div>

        {/* 10. Navegación hacia otros proyectos */}
        <nav aria-label={tp("eyebrow")} className="mt-20 grid gap-4 border-t border-line pt-10 sm:grid-cols-2">
          {[
            { project: prev, label: t("prev"), align: "left" as const },
            { project: next, label: t("next"), align: "right" as const },
          ].map(({ project: p, label, align }) => (
            <Link
              key={align}
              href={{ pathname: "/proyectos/[slug]", params: { slug: p.slug } }}
              className={cn(
                "group rounded-card border border-line bg-surface p-5 transition-colors hover:border-line-strong hover:bg-surface-raised",
                align === "right" && "sm:text-right",
              )}
            >
              <span
                className={cn(
                  "inline-flex items-center gap-2 text-xs text-slate-blue",
                  align === "right" && "sm:flex-row-reverse",
                )}
              >
                {align === "left" ? (
                  <ArrowLeft aria-hidden className="size-3.5" />
                ) : (
                  <ArrowRight aria-hidden className="size-3.5" />
                )}
                {label}
              </span>
              <span className="mt-2 block font-medium text-frost">
                <span className="font-mono text-slate-blue">{p.number}</span> {p.name[locale]}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </article>
  );
}
