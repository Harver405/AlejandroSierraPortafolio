import type { Localized } from "@/types";

/**
 * Datos personales y profesionales, tomados de la hoja de vida de Alejandro.
 * Por decisión de Alejandro NO se publican la fotografía ni la dirección de residencia.
 * Valores en null = pendientes (el sitio no mostrará ese enlace).
 */

export const profile = {
  displayName: "Alejandro Sierra",
  fullName: "Harver Alejandro Sierra García",
  role: {
    es: "Desarrollador de Software Full Stack (Web y Móvil)",
    en: "Full Stack Software Developer (Web & Mobile)",
  } satisfies Localized,
  title: { es: "Ingeniero de Sistemas", en: "Systems Engineer" } satisfies Localized,
  location: {
    es: "Bucaramanga, Santander, Colombia",
    en: "Bucaramanga, Santander, Colombia",
  } satisfies Localized,
  /** Según la hoja de vida: experiencia construyendo plataformas web completas. */
  experienceYears: 2,
  summary: {
    es: "Ingeniero de Sistemas de la Universidad Industrial de Santander (UIS). Diseño y construyo aplicaciones web, móviles y sistemas administrativos completos: desde el análisis de requerimientos y las interfaces hasta la lógica de negocio, las bases de datos, las integraciones y el despliegue.",
    en: "Systems Engineer from Universidad Industrial de Santander (UIS). I design and build complete web apps, mobile apps and administrative systems: from requirements analysis and interfaces to business logic, databases, integrations and deployment.",
  } satisfies Localized,
} as const;

export interface EducationItem {
  institution: string;
  degree: Localized;
  date: Localized;
}

export const education: EducationItem[] = [
  {
    institution: "Universidad Industrial de Santander (UIS)",
    degree: { es: "Ingeniería de Sistemas", en: "Systems Engineering" },
    date: { es: "Diciembre de 2026", en: "December 2026" },
  },
];

export const complementaryStudies: EducationItem[] = [
  {
    institution: "Cisco",
    degree: { es: "Fundamentos de redes", en: "Networking fundamentals" },
    date: { es: "Junio de 2024", en: "June 2024" },
  },
  {
    institution: "SENA",
    degree: {
      es: "Análisis exploratorio de datos en Python",
      en: "Exploratory data analysis in Python",
    },
    date: { es: "Octubre de 2024", en: "October 2024" },
  },
];

/** Especialidades técnicas según la hoja de vida. */
export const specialties: Localized<string[]> = {
  es: [
    "Full Stack: Next.js, React y TypeScript",
    "Móvil: React Native con Expo, hasta la publicación en Play Store",
    "Backend y bases de datos: Supabase / PostgreSQL, autenticación y control de acceso por roles",
    "Integraciones: pagos en línea, correo transaccional y tickets QR",
    "DevOps: Vercel, Git / GitHub, DNS y administración básica de servidores",
    "Ciberseguridad e IoT: investigación en sistemas multiagente para ciberdefensa",
    "Ciencia de datos: Python (Pandas, NumPy)",
    "Redes: fundamentos de Cisco",
  ],
  en: [
    "Full Stack: Next.js, React and TypeScript",
    "Mobile: React Native with Expo, through Play Store publishing",
    "Backend and databases: Supabase / PostgreSQL, authentication and role-based access control",
    "Integrations: online payments, transactional email and QR tickets",
    "DevOps: Vercel, Git / GitHub, DNS and basic server administration",
    "Cybersecurity and IoT: research on multi-agent systems for cyber defense",
    "Data science: Python (Pandas, NumPy)",
    "Networking: Cisco fundamentals",
  ],
};

export const softSkills: Localized<string[]> = {
  es: ["Adaptabilidad", "Resolución de problemas", "Compromiso y proactividad", "Trabajo en equipo"],
  en: ["Adaptability", "Problem solving", "Commitment and proactivity", "Teamwork"],
};

export const languages = ["TypeScript", "JavaScript", "Python", "SQL", "C++"];

/** Datos de contacto. */
export const contact = {
  /** Número en formato internacional sin "+" ni espacios (para wa.me). */
  whatsapp: "573182169446",
  phoneDisplay: "+57 318 216 9446",
  email: "harversierra236@gmail.com",
  github: null as string | null,
  linkedin: null as string | null,
};

export function whatsappUrl(message?: string): string {
  const base = `https://wa.me/${contact.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
