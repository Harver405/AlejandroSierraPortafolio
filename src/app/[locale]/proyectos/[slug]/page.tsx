import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ProjectDetail } from "@/components/projects/project-detail";
import { getProjectBySlug, projects } from "@/data/projects";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import type { Locale } from "@/types";

/** Genera en build todas las páginas de detalle, en ambos idiomas. */
export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map((project) => ({ locale, slug: project.slug })),
  );
}

function projectPath(locale: Locale, slug: string) {
  return getPathname({ locale, href: { pathname: "/proyectos/[slug]", params: { slug } } });
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/proyectos/[slug]">): Promise<Metadata> {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const title = project.name[locale];
  const description = project.description[locale];

  return {
    title,
    description,
    alternates: {
      canonical: projectPath(locale, slug),
      languages: {
        es: projectPath("es", slug),
        en: projectPath("en", slug),
        "x-default": projectPath("es", slug),
      },
    },
    openGraph: { title, description, type: "article" },
    // Mientras las fichas no estén enlazadas desde el sitio, no se indexan.
    robots: { index: false, follow: true },
  };
}

export default async function ProjectPage({ params }: PageProps<"/[locale]/proyectos/[slug]">) {
  const { locale: raw, slug } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);

  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return <ProjectDetail project={project} locale={locale} />;
}
