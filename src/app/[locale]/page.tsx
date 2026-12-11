import { getTranslations, setRequestLocale } from "next-intl/server";
import { About } from "@/components/sections/about";
import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { SectionPlaceholder } from "@/components/sections/section-placeholder";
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
      {/* Secciones pendientes: se reemplazan en sus sesiones correspondientes */}
      <SectionPlaceholder id={SECTION_IDS.projects} title={nav("projects")} session={5} />
      <SectionPlaceholder id={SECTION_IDS.technologies} title={nav("technologies")} session={7} />
      <SectionPlaceholder id={SECTION_IDS.process} title={ph("process")} session={7} />
      <SectionPlaceholder id={SECTION_IDS.packages} title={nav("packages")} session={8} />
      <SectionPlaceholder id={SECTION_IDS.conditions} title={ph("conditions")} session={8} />
      <SectionPlaceholder id={SECTION_IDS.contact} title={nav("contact")} session={9} />
    </>
  );
}
