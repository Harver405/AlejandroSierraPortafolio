import { ArrowLeft, Compass } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { buttonClasses } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { SECTION_IDS } from "@/lib/sections";

/** Página 404 con la identidad del sitio (se muestra dentro del layout, con navbar y pie). */
export default async function NotFound() {
  const t = await getTranslations("NotFound");

  return (
    <section className="section-y relative overflow-hidden">
      <div aria-hidden className="bg-grid absolute inset-0 opacity-50" />
      <div className="container-site relative flex min-h-[50vh] flex-col items-start justify-center">
        <p className="font-mono text-sm text-cyan">404</p>
        <h1 className="mt-3 max-w-2xl text-h2 text-frost">{t("title")}</h1>
        <p className="mt-4 max-w-xl text-lg text-slate-blue">{t("description")}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className={buttonClasses({ size: "lg" })}>
            <ArrowLeft aria-hidden className="size-4" />
            {t("home")}
          </Link>
          <Link
            href={{ pathname: "/", hash: SECTION_IDS.projects }}
            className={buttonClasses({ variant: "secondary", size: "lg" })}
          >
            <Compass aria-hidden className="size-4" />
            {t("projects")}
          </Link>
        </div>
      </div>
    </section>
  );
}
