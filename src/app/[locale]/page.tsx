import { ArrowRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Badge } from "@/components/ui/badge";
import { ButtonAnchor, ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ComplexityBadge } from "@/components/ui/complexity-badge";
import { Logo, LogoMark } from "@/components/ui/logo";
import { SectionHeading } from "@/components/ui/section-heading";
import { packages, priceExclusions } from "@/data/packages";
import { projects } from "@/data/projects";
import { formatPriceRange } from "@/lib/format";
import type { Locale } from "@/types";

const palette = [
  { name: "Grafito", hex: "#10151F", className: "bg-graphite" },
  { name: "Carbón azulado", hex: "#171F2D", className: "bg-surface" },
  { name: "Azul eléctrico", hex: "#2563EB", className: "bg-electric" },
  { name: "Cian", hex: "#06B6D4", className: "bg-cyan" },
  { name: "Blanco frío", hex: "#F8FAFC", className: "bg-frost" },
  { name: "Gris azulado", hex: "#94A3B8", className: "bg-slate-blue" },
];

/**
 * Página temporal: guía del sistema visual (Sesión 2).
 * Se reemplaza por la página principal en la Sesión 3.
 */
export default async function StyleGuidePage({ params }: PageProps<"/[locale]">) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("Setup");

  return (
    <main className="relative">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[28rem]" />

      <div className="container-site section-y relative">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Logo withTagline />
          <ButtonLink href="/" locale={locale === "es" ? "en" : "es"} variant="ghost">
            {t("switch")}
          </ButtonLink>
        </div>

        <div className="mt-16">
          <SectionHeading eyebrow={t("badge")} title={t("title")} description={t("intro")} />
        </div>

        {/* Paleta */}
        <section aria-labelledby="sg-colors" className="mt-16">
          <h3 id="sg-colors" className="text-h3">{t("colors")}</h3>
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {palette.map((c) => (
              <li key={c.hex} className="overflow-hidden rounded-card border border-line">
                <div className={`h-16 ${c.className}`} />
                <div className="bg-surface px-3 py-2">
                  <p className="text-sm font-medium">{c.name}</p>
                  <p className="font-mono text-xs text-slate-blue">{c.hex}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Tipografía y logo */}
        <section aria-labelledby="sg-type" className="mt-16 grid gap-6 lg:grid-cols-[2fr_1fr]">
          <Card>
            <h3 id="sg-type" className="text-h3">{t("typography")}</h3>
            <p className="mt-6 text-display font-semibold">{t("displaySample")}</p>
            <p className="mt-6 max-w-prose text-lg text-slate-blue">{t("bodySample")}</p>
            <p className="mt-4 font-mono text-sm text-cyan">Geist Sans · Geist Mono</p>
          </Card>
          <Card className="flex flex-col items-center justify-center gap-8">
            <LogoMark className="h-20 text-frost" />
            <div className="w-full rounded-control bg-frost p-6 text-center">
              <LogoMark className="mx-auto h-12 text-graphite" />
            </div>
          </Card>
        </section>

        {/* Botones */}
        <section aria-labelledby="sg-buttons" className="mt-16">
          <h3 id="sg-buttons" className="text-h3">{t("buttons")}</h3>
          <div className="mt-5 flex flex-wrap gap-3">
            <ButtonAnchor href="#sg-packages" size="lg">
              {t("primary")}
              <ArrowRight aria-hidden className="size-4" />
            </ButtonAnchor>
            <ButtonAnchor href="#sg-projects" variant="secondary" size="lg">
              {t("secondary")}
            </ButtonAnchor>
            <ButtonAnchor href="#sg-projects" variant="ghost" size="lg">
              {t("ghost")}
            </ButtonAnchor>
          </div>
        </section>

        {/* Proyectos con nivel de complejidad */}
        <section aria-labelledby="sg-projects" className="mt-16">
          <h3 id="sg-projects" className="text-h3">{t("projects")}</h3>
          <ul className="mt-5 grid gap-4 md:grid-cols-2">
            {projects.map((p) => (
              <li key={p.slug}>
                <Card interactive className="h-full">
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-sm text-slate-blue">{p.number}</span>
                    <ComplexityBadge complexity={p.complexity} kind={p.kind} />
                  </div>
                  <p className="mt-4 text-h3">{p.name[locale]}</p>
                  <p className="mt-1 text-sm text-slate-blue">{p.category[locale]}</p>
                  {p.stack.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {p.stack.map((tech) => (
                        <Badge key={tech}>{tech}</Badge>
                      ))}
                    </div>
                  )}
                </Card>
              </li>
            ))}
          </ul>
        </section>

        {/* Paquetes */}
        <section aria-labelledby="sg-packages" className="mt-16">
          <h3 id="sg-packages" className="text-h3">{t("packages")}</h3>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {packages.map((pkg) => (
              <li key={pkg.id}>
                <Card className={pkg.highlighted ? "h-full border-electric/50" : "h-full"}>
                  <ComplexityBadge complexity={pkg.complexity} />
                  <p className="mt-4 text-h3">{pkg.name[locale]}</p>
                  <p className="mt-2 text-sm text-slate-blue">{pkg.summary[locale]}</p>
                  <p className="mt-5 font-mono text-sm text-frost">
                    {formatPriceRange(pkg.price, locale)}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-frost">{priceExclusions[locale]}</p>
          <p className="mt-1 text-sm text-slate-blue">{t("referential")}</p>
        </section>
      </div>
    </main>
  );
}
