import { ArrowRight, MapPin, MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ButtonAnchor } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { whatsappUrl } from "@/data/profile";
import { SECTION_IDS } from "@/lib/sections";
import { HeroDiagram } from "./hero-diagram";

export async function Hero() {
  const t = await getTranslations("Hero");
  const focus = ["web", "mobile", "systems"] as const;

  return (
    <section
      id={SECTION_IDS.home}
      aria-labelledby="hero-title"
      className="relative overflow-hidden"
    >
      {/* Fondo: cuadrícula técnica y un halo discreto */}
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[32rem] w-[48rem] -translate-x-1/2 rounded-full bg-electric/10 blur-3xl"
      />

      <div className="container-site relative grid items-center gap-14 pt-14 pb-20 sm:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pt-24 lg:pb-28">
        <div>
          <Reveal onMount>
            <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.16em] text-cyan uppercase">
              <span aria-hidden className="h-px w-6 bg-cyan" />
              {t("eyebrow")}
            </p>
          </Reveal>

          {/* El título no se anima: es el contenido principal (LCP) */}
          <h1 id="hero-title" className="mt-5 text-display text-frost">
            {t("title")}
          </h1>

          <Reveal onMount delay={0.16}>
            <p className="mt-6 max-w-xl text-lg text-slate-blue sm:text-xl sm:leading-relaxed">
              {t("text")}
            </p>
          </Reveal>

          <Reveal onMount delay={0.24}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonAnchor href={`#${SECTION_IDS.projects}`} size="lg">
                {t("ctaProjects")}
                <ArrowRight aria-hidden className="size-4" />
              </ButtonAnchor>
              <ButtonAnchor href={`#${SECTION_IDS.contact}`} variant="secondary" size="lg">
                {t("ctaContact")}
              </ButtonAnchor>
            </div>

            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm text-slate-blue underline-offset-4 transition-colors hover:text-frost hover:underline"
            >
              <MessageCircle aria-hidden className="size-4 text-cyan" />
              {t("whatsapp")}
            </a>
          </Reveal>

          <Reveal onMount delay={0.32}>
            <div className="mt-12 border-t border-line pt-6">
              <p className="sr-only">{t("focusLabel")}</p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-frost">
                {focus.map((key) => (
                  <li key={key} className="flex items-center gap-2">
                    <span aria-hidden className="size-1.5 rounded-full bg-cyan" />
                    {t(`focus.${key}`)}
                  </li>
                ))}
                <li className="flex items-center gap-2 text-slate-blue">
                  <MapPin aria-hidden className="size-3.5" />
                  {t("location")}
                </li>
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal onMount delay={0.2} className="mx-auto w-full max-w-md lg:max-w-none">
          <HeroDiagram />
        </Reveal>
      </div>
    </section>
  );
}
