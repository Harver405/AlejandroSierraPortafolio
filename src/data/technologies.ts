import type { TechnologyCategory } from "@/types";

/**
 * Stack utilizado en los proyectos.
 * Sin porcentajes ni niveles de dominio: solo herramientas usadas en trabajos reales o en la formación.
 * `icon` apunta al registro de íconos de src/components/sections/technologies.tsx.
 */
export const technologies: TechnologyCategory[] = [
  {
    id: "frontend",
    title: { es: "Frontend", en: "Frontend" },
    description: {
      es: "Interfaces web rápidas, accesibles y adaptadas a cualquier pantalla.",
      en: "Fast, accessible web interfaces that adapt to any screen.",
    },
    items: [
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Tailwind CSS", icon: "tailwind" },
    ],
  },
  {
    id: "mobile",
    title: { es: "Desarrollo móvil", en: "Mobile development" },
    description: {
      es: "Aplicaciones para Android e iOS con una sola base de código.",
      en: "Android and iOS apps from a single codebase.",
    },
    items: [
      { name: "React Native", icon: "react" },
      { name: "Expo", icon: "expo" },
    ],
  },
  {
    id: "backend",
    title: { es: "Backend y bases de datos", en: "Backend & databases" },
    description: {
      es: "Datos, autenticación, permisos e integraciones con otros servicios.",
      en: "Data, authentication, permissions and integrations with other services.",
    },
    items: [
      { name: "Supabase", icon: "supabase" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: { es: "APIs e integraciones", en: "APIs & integrations" }, icon: "api" },
    ],
  },
  {
    id: "data",
    title: { es: "Datos y otros lenguajes", en: "Data & other languages" },
    description: {
      es: "Análisis y procesamiento de datos, y bases de programación.",
      en: "Data analysis and processing, plus programming fundamentals.",
    },
    items: [
      { name: "Python", icon: "python" },
      { name: "Pandas", icon: "pandas" },
      { name: "NumPy", icon: "numpy" },
      { name: "SQL", icon: "sql" },
      { name: "C++", icon: "cplusplus" },
    ],
  },
  {
    id: "tools",
    title: { es: "Herramientas y servicios", en: "Tools & services" },
    description: {
      es: "Control de versiones, despliegue, correo, pagos y archivos.",
      en: "Version control, deployment, email, payments and files.",
    },
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Vercel", icon: "vercel" },
      { name: "DNS", icon: "dns" },
      { name: "Resend", icon: "resend" },
      { name: "Bold", icon: "payments" },
      { name: "SheetJS", icon: "spreadsheet" },
    ],
  },
];
