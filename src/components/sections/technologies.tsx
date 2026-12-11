import { CreditCard, Database, FileSpreadsheet, Globe, Plug, type LucideIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import {
  siCplusplus,
  siCss,
  siExpo,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siNextdotjs,
  siNumpy,
  siPandas,
  siPostgresql,
  siPython,
  siReact,
  siResend,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { technologies } from "@/data/technologies";
import { cn } from "@/lib/cn";
import { SECTION_IDS } from "@/lib/sections";
import type { Locale } from "@/types";

/**
 * Registro de íconos. Las marcas usan los logotipos oficiales de Simple Icons (monocromo,
 * en la paleta del sitio); los conceptos sin logotipo usan Lucide.
 */
const BRAND_ICONS: Record<string, SimpleIcon> = {
  html5: siHtml5,
  css: siCss,
  javascript: siJavascript,
  typescript: siTypescript,
  react: siReact,
  nextjs: siNextdotjs,
  tailwind: siTailwindcss,
  expo: siExpo,
  supabase: siSupabase,
  postgresql: siPostgresql,
  python: siPython,
  pandas: siPandas,
  numpy: siNumpy,
  cplusplus: siCplusplus,
  git: siGit,
  github: siGithub,
  vercel: siVercel,
  resend: siResend,
};

const GENERIC_ICONS: Record<string, LucideIcon> = {
  api: Plug,
  sql: Database,
  dns: Globe,
  payments: CreditCard,
  spreadsheet: FileSpreadsheet,
};

function TechIcon({ icon }: { icon: string }) {
  const brand = BRAND_ICONS[icon];
  if (brand) {
    return (
      <svg aria-hidden viewBox="0 0 24 24" className="size-4 shrink-0 fill-current">
        <path d={brand.path} />
      </svg>
    );
  }
  const Generic = GENERIC_ICONS[icon] ?? Plug;
  return <Generic aria-hidden className="size-4 shrink-0" />;
}

/** Disposición en escritorio: las categorías con más herramientas ocupan más ancho. */
const SPAN: Record<string, string> = {
  frontend: "lg:col-span-2",
};

export async function Technologies({ locale }: { locale: Locale }) {
  const t = await getTranslations("Technologies");

  return (
    <section
      id={SECTION_IDS.technologies}
      aria-labelledby="technologies-title"
      className="section-y border-t border-line"
    >
      <div className="container-site">
        <Reveal>
          <SectionHeading
            id="technologies-title"
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
          />
        </Reveal>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {technologies.map((category, i) => (
            <li key={category.id} className={cn(SPAN[category.id])}>
              <Reveal delay={0.05 * i} className="h-full">
                <Card className="flex h-full flex-col">
                  <h3 className="text-h3 text-frost">{category.title[locale]}</h3>
                  <p className="mt-2 text-sm text-slate-blue">{category.description[locale]}</p>
                  <ul
                    aria-label={category.title[locale]}
                    className="mt-5 flex flex-wrap gap-2 border-t border-line pt-5"
                  >
                    {category.items.map((item) => {
                      const name = typeof item.name === "string" ? item.name : item.name[locale];
                      return (
                        <li
                          key={name}
                          className="group inline-flex items-center gap-2 rounded-control border border-line-strong bg-surface-raised px-3 py-1.5 text-sm text-frost transition-colors duration-200 hover:border-cyan/50 hover:text-cyan"
                        >
                          <span className="text-slate-blue transition-colors duration-200 group-hover:text-cyan">
                            <TechIcon icon={item.icon} />
                          </span>
                          {name}
                        </li>
                      );
                    })}
                  </ul>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm text-slate-blue">{t("note")}</p>
      </div>
    </section>
  );
}
