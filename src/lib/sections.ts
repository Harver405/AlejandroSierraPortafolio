/**
 * Anclas de la página principal. Una sola fuente para el navbar y las secciones.
 * `nav`: clave de traducción en "Nav" (solo las que aparecen en el menú).
 */
export const SECTION_IDS = {
  home: "inicio",
  about: "sobre-mi",
  services: "servicios",
  projects: "proyectos",
  technologies: "tecnologias",
  process: "como-trabajo",
  packages: "paquetes",
  conditions: "condiciones",
  contact: "contacto",
} as const;

export const NAV_ITEMS = [
  "home",
  "about",
  "services",
  "projects",
  "technologies",
  "packages",
  "contact",
] as const satisfies ReadonlyArray<keyof typeof SECTION_IDS>;

export type NavItem = (typeof NAV_ITEMS)[number];
