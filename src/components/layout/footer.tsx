import { getLocale, getTranslations } from "next-intl/server";
import { Logo } from "@/components/ui/logo";
import { contact, whatsappUrl } from "@/data/profile";
import { NAV_ITEMS, SECTION_IDS } from "@/lib/sections";

/** Año fijo: con cacheComponents la fecha actual no puede leerse al prerenderizar. Actualizar cada año. */
const COPYRIGHT_YEAR = 2026;

export async function Footer() {
  const locale = await getLocale();
  const t = await getTranslations("Footer");
  const nav = await getTranslations("Nav");

  return (
    <footer className="border-t border-line bg-graphite">
      <div className="container-site grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo className="h-8 w-auto" />
          <p className="mt-4 max-w-sm text-sm text-slate-blue">{t("tagline")}</p>
        </div>

        <nav aria-label={t("navLabel")}>
          <p className="font-mono text-xs tracking-[0.16em] text-slate-blue uppercase">
            {t("navTitle")}
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item}>
                <a
                  href={`/${locale}#${SECTION_IDS[item]}`}
                  className="inline-block py-1 text-frost/80 transition-colors hover:text-cyan"
                >
                  {nav(item)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="font-mono text-xs tracking-[0.16em] text-slate-blue uppercase">
            {t("contactTitle")}
          </p>
          <ul className="mt-4 space-y-1 text-sm">
            <li>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-1 text-frost/80 transition-colors hover:text-cyan"
              >
                WhatsApp · {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="inline-block py-1 break-all text-frost/80 transition-colors hover:text-cyan"
              >
                {contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="container-site py-5 text-xs text-slate-blue">
          © {COPYRIGHT_YEAR} Alejandro Sierra. {t("rights")}
        </p>
      </div>
    </footer>
  );
}
