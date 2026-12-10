import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "neutral" | "cyan" | "electric";

const tones: Record<Tone, string> = {
  neutral: "border-line-strong text-slate-blue",
  cyan: "border-cyan/35 bg-cyan/10 text-cyan",
  electric: "border-electric/40 bg-electric/15 text-[#93b4f8]",
};

interface BadgeProps {
  tone?: Tone;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

/** Etiqueta pequeña para categorías, tecnologías y estados. */
export function Badge({ tone = "neutral", icon, className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium leading-5",
        tones[tone],
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}
