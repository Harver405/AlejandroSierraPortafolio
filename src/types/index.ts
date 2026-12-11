export type Locale = "es" | "en";

/** Texto disponible en ambos idiomas. */
export type Localized<T = string> = Record<Locale, T>;

/**
 * Nivel de complejidad del desarrollo. Se usa para distinguir visualmente
 * los desarrollos sencillos de los más complejos.
 * - "sencillo": herramientas puntuales, sin backend o con lógica acotada.
 * - "complejo": sistemas con backend, roles, bases de datos e integraciones.
 */
export type ProjectComplexity = "sencillo" | "complejo";

/** "comercial" = desarrollo de software; "investigacion" = trabajo académico (presentación diferenciada). */
export type ProjectKind = "comercial" | "investigacion";

export type ProjectStatus =
  | "en-desarrollo"
  | "listo-lanzamiento"
  | "en-lanzamiento"
  | "en-produccion"
  | "finalizado"
  | "investigacion"
  | "por-confirmar";

export interface ProjectImage {
  src: string;
  alt: Localized;
  /** true mientras no exista una captura real del proyecto. */
  placeholder: boolean;
}

export interface Project {
  /** Número de proyecto según el portafolio (ej. "01"). */
  number: string;
  slug: string;
  kind: ProjectKind;
  complexity: ProjectComplexity;
  name: Localized;
  category: Localized;
  context?: Localized;
  description: Localized;
  /** Necesidad o problema. null = pendiente de documentar. */
  problem: Localized | null;
  /** Solución implementada. null = pendiente de documentar. */
  solution: Localized | null;
  features: Localized<string[]>;
  /** Arquitectura general, solo si puede documentarse con certeza. null = por documentar. */
  architecture?: Localized<string[]> | null;
  /** Aprendizajes y aspectos técnicos relevantes. null = por documentar. */
  learnings?: Localized<string[]> | null;
  stack: string[];
  status: ProjectStatus;
  /** Enlace de demostración. null = no existe o no se ha confirmado. */
  demoUrl: string | null;
  repoUrl: string | null;
  cover: ProjectImage;
  gallery: ProjectImage[];
  /** Notas internas sobre datos pendientes (no se muestran en el sitio). */
  pending?: string[];
}

export interface PriceRange {
  /** Valor mínimo en COP. */
  from: number;
  /** Valor máximo en COP. null = "desde", se cotiza según alcance. */
  to: number | null;
}

export interface Package {
  id: string;
  number: string;
  complexity: ProjectComplexity;
  name: Localized;
  /** Descripción breve del paquete. */
  summary: Localized;
  audience: Localized;
  includes: Localized<string[]>;
  /** true cuando la lista de "incluye" depende del alcance. */
  scopeDependent: boolean;
  price: PriceRange;
  /** Tiempo estimado de entrega, texto libre. */
  timeline: Localized;
  highlighted?: boolean;
}

export interface ComplementaryService {
  id: string;
  name: Localized;
  price: PriceRange | null;
  unit: Localized | null;
}

export interface ServiceCategory {
  id: string;
  icon: string;
  title: Localized;
  description: Localized;
  items: Localized<string[]>;
}

/** Herramienta del stack. `icon` = clave del registro de íconos en technologies.tsx. */
export interface TechnologyItem {
  name: string | Localized;
  icon: string;
}

export interface TechnologyCategory {
  id: string;
  title: Localized;
  description: Localized;
  items: TechnologyItem[];
}

/** Etapa del proceso de trabajo. */
export interface ProcessStep {
  number: string;
  title: Localized;
  description: Localized;
}
