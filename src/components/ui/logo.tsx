import { cn } from "@/lib/cn";

interface LogoMarkProps {
  className?: string;
  /** Texto accesible. Si el logo va junto al nombre escrito, usar decorative. */
  title?: string;
  decorative?: boolean;
}

/**
 * Monograma "AS_" vectorizado a partir del logo personal.
 * Las letras usan `currentColor` (claro sobre fondo oscuro, oscuro sobre claro);
 * el guion bajo siempre es cian.
 */
export function LogoMark({ className, title = "Alejandro Sierra", decorative }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 500 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-8 w-auto", className)}
      role={decorative ? undefined : "img"}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : title}
    >
      <g stroke="currentColor" strokeWidth="38" strokeLinejoin="miter" strokeMiterlimit="4">
        {/* A + S en un solo trazo */}
        <path d="M22 250 L150 28 L268 232 L392 232 L428 176 L392 120 L292 120 L262 72 L294 28 L420 28" />
        {/* Travesaño de la A */}
        <path d="M92 168 L182 168" />
      </g>
      <rect x="424" y="236" width="60" height="18" className="fill-cyan" />
    </svg>
  );
}

interface LogoProps {
  className?: string;
  /** Muestra el subtítulo "Systems Engineer". */
  withTagline?: boolean;
}

/** Logo completo: monograma + nombre. */
export function Logo({ className, withTagline = false }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3 text-frost", className)}>
      <LogoMark decorative className="h-7" />
      <span className="flex flex-col leading-none">
        <span className="text-base font-semibold tracking-tight">Alejandro Sierra</span>
        {withTagline && (
          <span className="mt-1 text-[0.6875rem] font-medium tracking-[0.18em] text-slate-blue uppercase">
            Systems Engineer
          </span>
        )}
      </span>
    </span>
  );
}
