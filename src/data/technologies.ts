import type { TechnologyCategory } from "@/types";

/** Sin porcentajes ni niveles de dominio: solo herramientas utilizadas. */
export const technologies: TechnologyCategory[] = [
  {
    id: "frontend",
    title: { es: "Frontend", en: "Frontend" },
    items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "mobile",
    title: { es: "Desarrollo móvil", en: "Mobile development" },
    items: ["React Native", "Expo"],
  },
  {
    id: "backend",
    title: { es: "Backend y bases de datos", en: "Backend & databases" },
    items: ["Supabase", "PostgreSQL", "APIs e integraciones"],
  },
  {
    id: "data",
    title: { es: "Datos y otros lenguajes", en: "Data & other languages" },
    items: ["Python", "Pandas", "NumPy", "SQL", "C++"],
  },
  {
    id: "tools",
    title: { es: "Herramientas y servicios", en: "Tools & services" },
    items: ["Git", "GitHub", "Vercel", "DNS", "Resend", "Bold", "SheetJS"],
  },
];
