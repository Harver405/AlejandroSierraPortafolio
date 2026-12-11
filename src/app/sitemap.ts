import type { MetadataRoute } from "next";
import { getPathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/lib/site";

/**
 * Páginas públicas indexables. Las páginas de detalle de proyecto no se incluyen
 * mientras no estén enlazadas desde el sitio (llevan noindex).
 */
const PAGES = ["/", "/proyectos"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((href) =>
    routing.locales.map((locale) => ({
      url: SITE_URL + getPathname({ locale, href }),
      changeFrequency: "monthly" as const,
      priority: href === "/" ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [l, SITE_URL + getPathname({ locale: l, href })]),
        ),
      },
    })),
  );
}
