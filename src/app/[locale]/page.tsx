import { setRequestLocale } from "next-intl/server";
import { About } from "@/components/sections/about";
import { Conditions } from "@/components/sections/conditions";
import { Contact } from "@/components/sections/contact";
import { Hero } from "@/components/sections/hero";
import { Packages } from "@/components/sections/packages";
import { Process } from "@/components/sections/process";
import { Projects } from "@/components/sections/projects";
import { Services } from "@/components/sections/services";
import { Technologies } from "@/components/sections/technologies";
import { JsonLd } from "@/components/seo/json-ld";
import type { Locale } from "@/types";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);

  return (
    <>
      <JsonLd locale={locale} />
      <Hero />
      <About locale={locale} />
      <Services locale={locale} />
      <Projects locale={locale} />
      <Technologies locale={locale} />
      <Process locale={locale} />
      <Packages locale={locale} />
      <Conditions locale={locale} />
      <Contact />
    </>
  );
}
