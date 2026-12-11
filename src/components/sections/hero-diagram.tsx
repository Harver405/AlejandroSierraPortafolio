import {
  CreditCard,
  Database,
  LayoutDashboard,
  ServerCog,
  ShieldCheck,
  Smartphone,
  type LucideIcon,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/cn";

interface NodeProps {
  icon: LucideIcon;
  label: string;
  tech: string;
  accent?: boolean;
  className?: string;
}

function Node({ icon: Icon, label, tech, accent, className }: NodeProps) {
  return (
    <li
      className={cn(
        "flex items-center gap-3 rounded-control border bg-surface px-3.5 py-3",
        accent ? "border-cyan/40" : "border-line",
        className,
      )}
    >
      <span
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-[0.5rem]",
          accent ? "bg-cyan/12 text-cyan" : "bg-surface-raised text-slate-blue",
        )}
      >
        <Icon aria-hidden className="size-4.5" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-frost">{label}</span>
        <span className="block font-mono text-xs leading-5 text-slate-blue">{tech}</span>
      </span>
    </li>
  );
}

/** Conector vertical entre capas del esquema. */
function Connector() {
  return (
    <div aria-hidden className="flex justify-center py-1.5">
      <span className="h-6 w-px bg-linear-to-b from-cyan/60 to-line-strong" />
    </div>
  );
}

/**
 * Esquema de arquitectura en capas: clientes → lógica/API → datos e integraciones.
 * Usa solo tecnologías confirmadas en los proyectos del portafolio.
 */
export async function HeroDiagram() {
  const t = await getTranslations("Hero.diagram");

  return (
    <figure
      aria-label={t("label")}
      className="relative rounded-card border border-line bg-graphite/60 p-4 shadow-card backdrop-blur-sm sm:p-5"
    >
      <div className="mb-4 flex items-center gap-1.5" aria-hidden>
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="size-2.5 rounded-full bg-line-strong" />
        <span className="size-2.5 rounded-full bg-cyan/70" />
      </div>

      <ul className="grid grid-cols-2 gap-3">
        <Node icon={Smartphone} label={t("mobile")} tech="React Native · Expo" />
        <Node icon={LayoutDashboard} label={t("web")} tech="Next.js · React" />
      </ul>
      <Connector />
      <ul className="grid gap-3">
        <Node icon={ServerCog} label={t("api")} tech="TypeScript · Vercel" accent />
      </ul>
      <Connector />
      <ul className="grid grid-cols-2 gap-3">
        <Node icon={ShieldCheck} label={t("auth")} tech="Supabase Auth" />
        <Node icon={Database} label={t("db")} tech="PostgreSQL" />
        <Node icon={CreditCard} label={t("integrations")} tech="Bold · Resend" className="col-span-2" />
      </ul>

      <figcaption className="mt-4 font-mono text-xs text-slate-blue">
        <span className="text-cyan">{"//"}</span> {t("caption")}
      </figcaption>
    </figure>
  );
}
