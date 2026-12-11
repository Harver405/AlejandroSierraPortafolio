import { getTranslations, setRequestLocale } from "next-intl/server";
import { About } from "@/components/sections/about";
import { Hero } from "@/components/sections/hero";
import { Process } from "@/components/sections/process";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";
import { SectionPlaceholder } from "@/components/sections/section-placeholder";
import { Technologies } from "@/components/sections/technologies";
import { SECTION_IDS } from "@/lib/sections";
import type { Locale } from "@/types";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const nav = await getTranslations("Nav");
  const ph = await getTranslations("Placeholder");

  return (
    <>
      <Hero />
      <About locale={locale} />
      <Services locale={locale} />
      <Projects locale={locale} />
      {/* Secciones pendientes: se reemplazan en sus sesiones correspondientes */}
      <Technologies locale={locale} />
      <Process locale={locale} />
      <SectionPlaceholder id={SECTION_IDS.packages} title={nav("packages")} session={8} />
      <SectionPlaceholder id={SECTION_IDS.conditions} title={ph("conditions")} session={8} />
      <SectionPlaceholder id={SECTION_IDS.contact} title={nav("contact")} session={9} />
    </>
  );
}
