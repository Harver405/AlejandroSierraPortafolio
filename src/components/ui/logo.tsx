import Image from "next/image";
import { cn } from "@/lib/cn";

/**
 * Logo personal (PNG original de Alejandro, fondo transparente).
 * Archivos en /public/images/brand:
 * - logo.png / logo-mark.png: tinta oscura, para fondos claros.
 * - logo-light.png / logo-mark-light.png: tinta clara, para fondos oscuros (por defecto).
 */
type Tone = "light" | "dark";

const FULL = { width: 724, height: 132 };
const MARK = { width: 257, height: 132 };

interface LogoProps {
  /** "light" para fondos oscuros (por defecto), "dark" para fondos claros. */
  tone?: Tone;
  className?: string;
  priority?: boolean;
}

/** Logo completo: monograma AS_ + "Alejandro Sierra / Systems Engineer". */
export function Logo({ tone = "light", className, priority }: LogoProps) {
  return (
    <Image
      src={tone === "light" ? "/images/brand/logo-light.png" : "/images/brand/logo.png"}
      alt="Alejandro Sierra — Systems Engineer"
      width={FULL.width}
      height={FULL.height}
      priority={priority}
      className={cn("w-auto", className ?? "h-9")}
    />
  );
}

interface LogoMarkProps extends LogoProps {
  /** Si va junto al nombre escrito, marcarlo como decorativo. */
  decorative?: boolean;
}

/** Solo el monograma AS_. */
export function LogoMark({ tone = "light", className, priority, decorative }: LogoMarkProps) {
  return (
    <Image
      src={tone === "light" ? "/images/brand/logo-mark-light.png" : "/images/brand/logo-mark.png"}
      alt={decorative ? "" : "Alejandro Sierra"}
      width={MARK.width}
      height={MARK.height}
      priority={priority}
      className={cn("w-auto", className ?? "h-8")}
    />
  );
}
