import { BookOpen, Box, Layers } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { ProjectComplexity, ProjectKind } from "@/types";
import { Badge } from "./badge";

interface ComplexityBadgeProps {
  complexity: ProjectComplexity;
  kind?: ProjectKind;
  className?: string;
}

/**
 * Distingue visualmente los desarrollos:
 * - Sencillo: etiqueta neutra con icono de bloque único.
 * - Complejo: etiqueta cian con icono de capas.
 * - Investigación: etiqueta azul, presentación diferenciada.
 */
export async function ComplexityBadge({ complexity, kind, className }: ComplexityBadgeProps) {
  const t = await getTranslations("Complexity");
  const iconClass = "size-3.5";

  if (kind === "investigacion") {
    return (
      <Badge tone="electric" icon={<BookOpen aria-hidden className={iconClass} />} className={className}>
        {t("investigacion")}
      </Badge>
    );
  }

  if (complexity === "complejo") {
    return (
      <Badge tone="cyan" icon={<Layers aria-hidden className={iconClass} />} className={className}>
        {t("complejo")}
      </Badge>
    );
  }

  return (
    <Badge tone="neutral" icon={<Box aria-hidden className={iconClass} />} className={className}>
      {t("sencillo")}
    </Badge>
  );
}
