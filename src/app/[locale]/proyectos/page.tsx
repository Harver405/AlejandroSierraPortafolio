import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Projects } from "@/components/sections/projects";
import type { Locale } from "@/types";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/proyectos">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "ProjectDetail" });
  return {
    title: `${t("listTitle")} — Alejandro Sierra`,
    alternates: {
      canonical: locale === "es" ? "/es/proyectos" : "/en/projects",
      languages: { es: "/es/proyectos", en: "/en/projects", "x-default": "/es/proyectos" },
    },
  };
}

/** /es/proyectos y /en/projects: listado completo con filtro (misma sección de la portada). */
export default async function ProjectsPage({ params }: PageProps<"/[locale]/proyectos">) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("ProjectDetail");
  return (
    <>
      <h1 className="sr-only">{t("listTitle")} — Alejandro Sierra</h1>
      <Projects locale={locale} />
    </>
  );
}
