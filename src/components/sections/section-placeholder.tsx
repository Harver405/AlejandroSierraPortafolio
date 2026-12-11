import { getTranslations } from "next-intl/server";

interface SectionPlaceholderProps {
  id: string;
  title: string;
  session: number;
}

/**
 * Marcador temporal para las secciones aún no construidas.
 * Mantiene las anclas del navbar funcionando. Se elimina al construir cada sección.
 */
export async function SectionPlaceholder({ id, title, session }: SectionPlaceholderProps) {
  const t = await getTranslations("Placeholder");
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line">
      <div className="container-site py-16">
        <h2 id={`${id}-title`} className="text-h3 text-frost">
          {title}
        </h2>
        <p className="mt-2 font-mono text-xs text-slate-blue">{t("note", { session })}</p>
      </div>
    </section>
  );
}
