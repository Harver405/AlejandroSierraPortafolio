import {
  ArrowRight,
  Database,
  Globe,
  LayoutDashboard,
  Smartphone,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ButtonAnchor } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/services";
import { SECTION_IDS } from "@/lib/sections";
import type { Locale } from "@/types";

/** Íconos permitidos para los servicios (nombre en services.ts → componente). */
const ICONS: Record<string, LucideIcon> = {
  Globe,
  Smartphone,
  LayoutDashboard,
  Workflow,
  Database,
};

export async function Services({ locale }: { locale: Locale }) {
  const t = await getTranslations("Services");

  return (
    <section
      id={SECTION_IDS.services}
      aria-labelledby="services-title"
      className="section-y border-t border-line"
    >
      <div className="container-site">
        <Reveal>
          <SectionHeading
            id="services-title"
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
          />
        </Reveal>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = ICONS[service.icon] ?? Globe;
            return (
              <li key={service.id}>
                <Reveal delay={0.05 * i} className="h-full">
                  <Card interactive className="flex h-full flex-col">
                    <span className="flex size-11 items-center justify-center rounded-control border border-cyan/25 bg-cyan/10 text-cyan">
                      <Icon aria-hidden className="size-5" />
                    </span>
                    <h3 className="mt-5 text-h3 text-frost">{service.title[locale]}</h3>
                    <p className="mt-2 text-slate-blue">{service.description[locale]}</p>
                    <ul className="mt-5 space-y-2 border-t border-line pt-5 text-sm text-frost">
                      {service.items[locale].map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-cyan" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Card>
                </Reveal>
              </li>
            );
          })}

          <li>
            <Reveal delay={0.25} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-card border border-electric/40 bg-linear-to-br from-electric/15 to-surface p-6">
                <div>
                  <h3 className="text-h3 text-frost">{t("ctaTitle")}</h3>
                  <p className="mt-2 text-slate-blue">{t("ctaText")}</p>
                </div>
                <ButtonAnchor href={`#${SECTION_IDS.contact}`} className="mt-8 self-start">
                  {t("ctaButton")}
                  <ArrowRight aria-hidden className="size-4" />
                </ButtonAnchor>
              </div>
            </Reveal>
          </li>
        </ul>
      </div>
    </section>
  );
}
