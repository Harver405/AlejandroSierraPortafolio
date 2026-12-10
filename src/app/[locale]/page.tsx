import { CheckCircle2 } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { packages, priceExclusions } from "@/data/packages";
import { projects } from "@/data/projects";
import { Link } from "@/i18n/navigation";
import { formatPriceRange } from "@/lib/format";
import type { Locale } from "@/types";

/**
 * Página temporal de verificación (Sesión 1).
 * Comprueba i18n, datos y precios. Se reemplaza en la Sesión 3.
 */
export default async function SetupPage({ params }: PageProps<"/[locale]">) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  setRequestLocale(locale);
  const t = await getTranslations("Setup");
  const tc = await getTranslations("Complexity");

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-16">
      <p className="text-sm font-medium tracking-wide text-cyan uppercase">{t("badge")}</p>
      <h1 className="mt-3 flex items-center gap-3 text-3xl font-semibold">
        <CheckCircle2 aria-hidden className="size-8 text-cyan" />
        {t("title")}
      </h1>
      <p className="mt-4 text-slate-blue">{t("intro")}</p>

      <Link
        href="/"
        locale={locale === "es" ? "en" : "es"}
        className="mt-6 inline-block rounded-lg bg-electric px-4 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-cyan"
      >
        {t("switch")}
      </Link>

      <h2 className="mt-12 text-xl font-semibold">{t("projects")}</h2>
      <ul className="mt-4 space-y-2">
        {projects.map((p) => (
          <li
            key={p.slug}
            className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-surface px-4 py-3"
          >
            <span>
              <span className="font-mono text-slate-blue">{p.number}</span> {p.name[locale]}
            </span>
            <span className="text-xs text-cyan">
              {p.kind === "investigacion" ? tc("investigacion") : tc(p.complexity)}
            </span>
          </li>
        ))}
      </ul>

      <h2 className="mt-12 text-xl font-semibold">{t("packages")}</h2>
      <ul className="mt-4 space-y-2">
        {packages.map((pkg) => (
          <li
            key={pkg.id}
            className="rounded-lg bg-surface px-4 py-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-medium">{pkg.name[locale]}</span>
              <span className="font-mono text-sm">{formatPriceRange(pkg.price, locale)}</span>
            </div>
            <p className="mt-1 text-sm text-slate-blue">{pkg.summary[locale]}</p>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-sm text-frost">{priceExclusions[locale]}</p>
      <p className="mt-1 text-sm text-slate-blue">{t("referential")}</p>
    </main>
  );
}
