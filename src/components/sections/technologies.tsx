import { CreditCard, Database, FileSpreadsheet, Globe, Plug, type LucideIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import {
  siCplusplus,
  siCss,
  siExpo,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siNextdotjs,
  siNumpy,
  siPandas,
  siPostgresql,
  siPython,
  siReact,
  siResend,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { technologies } from "@/data/technologies";
import { cn } from "@/lib/cn";
import { SECTION_IDS } from "@/lib/sections";
import type { Locale } from "@/types";

/**
 * Registro de íconos. Las marcas usan los logotipos oficiales de Simple Icons (monocromo,
 * en la paleta del sitio); los conceptos sin logotipo usan Lucide.
 */
const BRAND_ICONS: Record<string, SimpleIcon> = {
  html5: siHtml5,
  css: siCss,
  javascript: siJavascript,
  typescript: siTypescript,
  react: siReact,
  nextjs: siNextdotjs,
  tailwind: siTailwindcss,
  expo: siExpo,
  supabase: siSupabase,
  postgresql: siPostgresql,
  python: siPython,
  pandas: siPandas,
  numpy: siNumpy,
  cplusplus: siCplusplus,
  git: siGit,
  github: siGithub,
  vercel: siVercel,
  resend: siResend,
};

const GENERIC_ICONS: Record<string, LucideIcon> = {
  api: Plug,
  sql: Database,
  dns: Globe,
  payments: CreditCard,
  spreadsheet: FileSpreadsheet,
};

function TechIcon({ icon, className = "size-4" }: { icon: string; className?: string }) {
  const brand = BRAND_ICONS[icon];
  if (brand) {
    return (
      <svg aria-hidden viewBox="0 0 24 24" className={cn("shrink-0 fill-current", className)}>
        <path d={brand.path} />
      </svg>
    );
  }
  const Generic = GENERIC_ICONS[icon] ?? Plug;
  return <Generic aria-hidden className={cn("shrink-0", className)} />;
}

interface MarqueeItem {
  name: string;
  icon: string;
}

/**
 * Fila de logos en movimiento continuo. La lista se duplica para que el ciclo no tenga
 * cortes; la copia se oculta a lectores de pantalla. Se detiene al pasar el cursor y,
 * con "reducir movimiento" activo, queda estática y en varias líneas.
 */
function MarqueeRow({ items, reverse = false }: { items: MarqueeItem[]; reverse?: boolean }) {
  const renderList = (copy: boolean) => (
    <ul
      aria-hidden={copy || undefined}
      className={cn(
        "flex shrink-0 gap-3 pr-3 motion-reduce:w-full motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:pr-0",
        copy && "motion-reduce:hidden",
      )}
    >
      {items.map((item) => (
        <li
          key={item.name}
          className="group flex items-center gap-3 rounded-card border border-line bg-surface px-5 py-3.5 text-frost transition-colors duration-200 hover:border-cyan/50"
        >
          <span className="text-slate-blue transition-colors duration-200 group-hover:text-cyan">
            <TechIcon icon={item.icon} className="size-6" />
          </span>
          <span className="text-sm font-medium whitespace-nowrap">{item.name}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="group/row flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] motion-reduce:[mask-image:none]">
      <div
        className={cn(
          "flex w-max animate-marquee group-hover/row:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none",
          reverse && "[animation-direction:reverse]",
        )}
      >
        {renderList(false)}
        {renderList(true)}
      </div>
    </div>
  );
}

export async function Technologies({ locale }: { locale: Locale }) {
  const t = await getTranslations("Technologies");

  const toItems = (ids: string[]): MarqueeItem[] =>
    technologies
      .filter((category) => ids.includes(category.id))
      .flatMap((category) => category.items)
      .map((item) => ({
        name: typeof item.name === "string" ? item.name : item.name[locale],
        icon: item.icon,
      }));
  const rowA = toItems(["frontend", "mobile"]);
  const rowB = toItems(["backend", "data", "tools"]);

  return (
    <section
      id={SECTION_IDS.technologies}
      aria-labelledby="technologies-title"
      className="section-y border-t border-line"
    >
      <div className="container-site">
        <Reveal>
          <SectionHeading
            id="technologies-title"
            eyebrow={t("eyebrow")}
            title={t("title")}
            description={t("description")}
          />
        </Reveal>

        {/* Carrusel de logos */}
        <Reveal className="mt-12">
          <div role="region" aria-label={t("carouselLabel")} className="space-y-3">
            <MarqueeRow items={rowA} />
            <MarqueeRow items={rowB} reverse />
          </div>
        </Reveal>

        <p className="mt-6 text-sm text-slate-blue">{t("note")}</p>
      </div>
    </section>
  );
}
