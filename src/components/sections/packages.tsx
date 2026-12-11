import { ArrowRight, Check, Clock, Info } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ButtonAnchor } from "@/components/ui/button";
import { ComplexityBadge } from "@/components/ui/complexity-badge";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { complementaryServices, packages, priceExclusions } from "@/data/packages";
import { cn } from "@/lib/cn";
import { formatCOP, formatPriceRange } from "@/lib/format";
import { SECTION_IDS } from "@/lib/sections";
import type { Locale, PriceRange } from "@/types";

/** Precio grande: "$ 1.200.000 – $ 2.500.000" o "Desde $ 8.000.000". */
function Price({ range, fromLabel }: { range: PriceRange; fromLabel: string }) {
  if (range.to === null) {
    return (
      <p className="flex flex-col">
        <span className="text-xs text-slate-blue">{fromLabel}</span>
        <span className="text-2xl font-semibold tracking-tight text-frost">
          {formatCOP(range.from)}
        </span>
      </p>
    );
  }
  return (
    <p className="flex flex-col">
      <span className="text-2xl font-semibold tracking-tight text-frost">
        {formatCOP(range.from)}
      </span>
      <span className="text-sm text-slate-blue">– {formatCOP(range.to)}</span>
    </p>
  );
}

export async function Packages({ locale }: { locale: Locale }) {
  const t = await getTranslations("Packages");

  return (
    <section
      id={SECTION_IDS.packages}
      aria-labelledby="packages-title"
      className="section-y border-t border-line"
    >
      <div className="container-site">
        <Reveal>
          <SectionHeading
            id="packages-title"
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
          />
        </Reveal>

        <ul className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {packages.map((pkg, i) => (
            <li key={pkg.id}>
              <Reveal delay={0.05 * i} className="h-full">
                <article
                  aria-labelledby={`package-${pkg.id}`}
                  className={cn(
                    "relative flex h-full flex-col rounded-card border bg-surface p-6 shadow-card",
                    pkg.highlighted ? "border-electric/50" : "border-line",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm text-slate-blue">{pkg.number}</span>
                    <ComplexityBadge complexity={pkg.complexity} />
                  </div>
                  <h3 id={`package-${pkg.id}`} className="mt-4 text-h3 text-frost">
                    {pkg.name[locale]}
                  </h3>
                  <p className="mt-2 text-sm text-slate-blue">{pkg.summary[locale]}</p>

                  <div className="mt-6 border-t border-line pt-5">
                    <Price range={pkg.price} fromLabel={t("from")} />
                    <p className="mt-1 text-xs text-slate-blue">COP · {t("referential")}</p>
                    <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-blue">
                      <Clock aria-hidden className="size-3.5" />
                      {pkg.timeline[locale]}
                    </p>
                  </div>

                  <p className="mt-5 text-sm text-frost">{pkg.audience[locale]}</p>
                  <p className="mt-4 font-mono text-xs tracking-[0.12em] text-slate-blue uppercase">
                    {pkg.scopeDependent ? t("includesScope") : t("includes")}
                  </p>
                  <ul className="mt-3 mb-6 space-y-2 text-sm text-frost">
                    {pkg.includes[locale].map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-cyan" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <ButtonAnchor
                    href={`#${SECTION_IDS.contact}`}
                    variant={pkg.highlighted ? "primary" : "secondary"}
                    className="mt-auto w-full"
                  >
                    {t("cta")}
                    <ArrowRight aria-hidden className="size-4" />
                  </ButtonAnchor>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <div className="mt-6 flex gap-3 rounded-card border border-line bg-surface/60 p-5 text-sm text-slate-blue">
            <Info aria-hidden className="mt-0.5 size-4 shrink-0 text-cyan" />
            <p>
              {priceExclusions[locale]} {t("customNote")}
            </p>
          </div>
        </Reveal>

        {/* Servicios complementarios */}
        <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-12">
          <Reveal>
            <h3 className="text-h3 text-frost">{t("extrasTitle")}</h3>
            <p className="mt-2 text-slate-blue">{t("extrasDescription")}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <ul className="divide-y divide-line overflow-hidden rounded-card border border-line bg-surface">
              {complementaryServices.map((service) => (
                <li
                  key={service.id}
                  className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-4"
                >
                  <span className="text-frost">{service.name[locale]}</span>
                  <span className="text-sm text-slate-blue">
                    {service.price ? (
                      <>
                        <span className="text-frost">{formatPriceRange(service.price, locale)}</span>
                        {service.unit && <> · {service.unit[locale]}</>}
                      </>
                    ) : (
                      t("byScope")
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
