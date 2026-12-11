import { Award, Check, GraduationCap, MapPin } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { complementaryStudies, education, profile, softSkills, specialties } from "@/data/profile";
import { SECTION_IDS } from "@/lib/sections";
import type { Locale } from "@/types";

const FOCUS = ["fullstack", "web", "mobile", "admin", "automation", "data"] as const;

export async function About({ locale }: { locale: Locale }) {
  const t = await getTranslations("About");

  return (
    <section id={SECTION_IDS.about} aria-labelledby="about-title" className="section-y border-t border-line">
      <div className="container-site grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        {/* Perfil */}
        <div>
          <Reveal>
            <SectionHeading id="about-title" eyebrow={t("eyebrow")} title={t("title")} />
          </Reveal>
          <Reveal delay={0.08}>
            <div className="mt-8 space-y-5 text-lg text-slate-blue">
              <p>{t("p1")}</p>
              <p>{t("p2")}</p>
              <p className="text-frost">{t("p3")}</p>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <ul className="mt-10 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {FOCUS.map((key) => (
                <li key={key} className="flex items-center gap-3 text-frost">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-cyan/12 text-cyan">
                    <Check aria-hidden className="size-3.5" />
                  </span>
                  {t(`focus.${key}`)}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Formación y especialidades */}
        <div className="space-y-5">
          <Reveal delay={0.1}>
            <Card>
              <h3 className="flex items-center gap-2 text-sm font-semibold tracking-wide text-slate-blue uppercase">
                <GraduationCap aria-hidden className="size-4 text-cyan" />
                {t("education")}
              </h3>
              <ul className="mt-4 space-y-4">
                {education.map((item) => (
                  <li key={item.institution}>
                    <p className="text-h3 text-frost">{item.degree[locale]}</p>
                    <p className="mt-1 text-slate-blue">{item.institution}</p>
                    <p className="mt-1 font-mono text-xs text-cyan">{item.date[locale]}</p>
                  </li>
                ))}
              </ul>

              <h3 className="mt-7 flex items-center gap-2 border-t border-line pt-6 text-sm font-semibold tracking-wide text-slate-blue uppercase">
                <Award aria-hidden className="size-4 text-cyan" />
                {t("complementary")}
              </h3>
              <ul className="mt-4 space-y-3">
                {complementaryStudies.map((item) => (
                  <li key={item.institution} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <span>
                      <span className="font-medium text-frost">{item.institution}</span>
                      <span className="text-slate-blue"> · {item.degree[locale]}</span>
                    </span>
                    <span className="font-mono text-xs text-slate-blue">{item.date[locale]}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-sm text-slate-blue">
                <span className="text-frost">
                  {t("experience", { years: profile.experienceYears })}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin aria-hidden className="size-3.5" />
                  {profile.location[locale]}
                </span>
              </div>
            </Card>
          </Reveal>

          <Reveal delay={0.16}>
            <Card>
              <h3 className="text-sm font-semibold tracking-wide text-slate-blue uppercase">
                {t("specialties")}
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {specialties[locale].map((item) => {
                  const [area, ...rest] = item.split(": ");
                  return (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan" />
                      <span>
                        <span className="font-medium text-frost">{area}</span>
                        {rest.length > 0 && <span className="text-slate-blue">: {rest.join(": ")}</span>}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <h3 className="mt-7 border-t border-line pt-6 text-sm font-semibold tracking-wide text-slate-blue uppercase">
                {t("softSkills")}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {softSkills[locale].map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-line-strong px-3 py-1 text-xs text-frost"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
