import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps } from "@/data/process";
import { SECTION_IDS } from "@/lib/sections";
import type { Locale } from "@/types";

/**
 * Proceso de trabajo como línea de etapas: vertical en móvil y tableta,
 * horizontal de siete columnas en escritorio.
 */
export async function Process({ locale }: { locale: Locale }) {
  const t = await getTranslations("Process");

  return (
    <section
      id={SECTION_IDS.process}
      aria-labelledby="process-title"
      className="section-y border-t border-line"
    >
      <div className="container-site">
        <Reveal>
          <SectionHeading
            id="process-title"
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
          />
        </Reveal>

        <ol className="relative mt-12 grid gap-8 lg:grid-cols-7 lg:gap-5">
          {/* Línea de proceso */}
          <span
            aria-hidden
            className="absolute top-2 bottom-2 left-[1.1875rem] w-px bg-linear-to-b from-electric via-cyan to-line lg:top-[1.1875rem] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto lg:bg-linear-to-r"
          />
          {processSteps.map((step, i) => (
            <li key={step.number} className="relative">
              <Reveal delay={0.05 * i} className="flex gap-5 lg:flex-col lg:gap-0">
                <span className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border border-cyan/40 bg-graphite font-mono text-sm font-medium text-cyan">
                  {step.number}
                </span>
                <div className="pt-1.5 lg:pt-5">
                  <h3 className="font-semibold text-frost">{step.title[locale]}</h3>
                  <p className="mt-1.5 text-sm text-slate-blue">{step.description[locale]}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
