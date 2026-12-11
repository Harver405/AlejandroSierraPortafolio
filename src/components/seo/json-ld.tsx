import { getTranslations } from "next-intl/server";
import { contact, profile } from "@/data/profile";
import { SITE_URL } from "@/lib/site";
import type { Locale } from "@/types";

/** Datos estructurados (schema.org) de la persona y su servicio profesional. */
export async function JsonLd({ locale }: { locale: Locale }) {
  const t = await getTranslations("Schema");
  const meta = await getTranslations("Metadata");
  const url = `${SITE_URL}/${locale}`;
  const sameAs = [contact.github, contact.linkedin].filter(Boolean);

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: profile.displayName,
        jobTitle: t("jobTitle"),
        url,
        email: `mailto:${contact.email}`,
        telephone: contact.phoneDisplay.replace(/\s/g, ""),
        address: { "@type": "PostalAddress", addressLocality: "Bucaramanga", addressCountry: "CO" },
        alumniOf: { "@type": "CollegeOrUniversity", name: "Universidad Industrial de Santander" },
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: profile.displayName,
        description: meta("description"),
        url,
        areaServed: "CO",
        priceRange: "COP",
        founder: { "@id": `${SITE_URL}/#person` },
        address: { "@type": "PostalAddress", addressLocality: "Bucaramanga", addressCountry: "CO" },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Contenido generado en el servidor a partir de datos propios; se escapa "<".
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
