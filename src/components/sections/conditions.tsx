import {
  CalendarClock,
  ChevronDown,
  FileKey,
  Plug,
  Server,
  ShieldCheck,
  Target,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { conditions } from "@/data/conditions";
import { SECTION_IDS } from "@/lib/sections";
import type { Locale } from "@/types";

const ICONS: Record<string, LucideIcon> = {
  Target,
  Server,
  Plug,
  Wrench,
  ShieldCheck,
  CalendarClock,
  FileKey,
};

/**
 * Condiciones de contratación en acordeón nativo (<details>): accesible con teclado
 * y sin JavaScript. El primer grupo aparece abierto.
 */
export async function Conditions({ locale }: { locale: Locale }) {
  const t = await getTranslations("Conditions");

  return (
    <section
      id={SECTION_IDS.conditions}
      aria-labelledby="conditions-title"
      className="section-y border-t border-line"
    >
      <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="conditions-title"
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
          />
          <p className="mt-6 border-l-2 border-cyan/50 pl-4 text-sm text-slate-blue">
            {t("disclaimer")}
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="divide-y divide-line overflow-hidden rounded-card border border-line bg-surface">
            {conditions.map((group, i) => {
              const Icon = ICONS[group.icon] ?? Target;
              return (
                <details key={group.id} open={i === 0} className="group">
                  <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-4 transition-colors hover:bg-surface-raised focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cyan [&::-webkit-details-marker]:hidden">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-control border border-cyan/25 bg-cyan/10 text-cyan">
                      <Icon aria-hidden className="size-4" />
                    </span>
                    <span className="flex-1 font-medium text-frost">{group.title[locale]}</span>
                    <ChevronDown
                      aria-hidden
                      className="size-4 shrink-0 text-slate-blue transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <ul className="space-y-2.5 px-5 pt-1 pb-5 pl-[4.25rem] text-sm text-slate-blue">
                    {group.items[locale].map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-cyan" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </details>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
