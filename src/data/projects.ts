import type { Localized, Project, ProjectImage } from "@/types";

/**
 * Proyectos del portafolio, en el orden en que se muestran.
 *
 * Reglas:
 * - No inventar funcionalidades, clientes, resultados, métricas ni enlaces.
 * - `problem` / `solution` en null = pendiente de documentar (el sitio mostrará un marcador).
 * - `complexity` distingue los desarrollos sencillos de los complejos; editable aquí.
 * - Las imágenes `placeholder: true` se reemplazan por capturas reales en
 *   /public/images/projects/<carpeta>/.
 */

function placeholderImage(folder: string, name: Localized): ProjectImage {
  return {
    src: `/images/projects/${folder}/cover.webp`,
    alt: {
      es: `Captura pendiente — ${name.es}`,
      en: `Screenshot pending — ${name.en}`,
    },
    placeholder: true,
  };
}

function screenshot(folder: string, name: Localized): ProjectImage {
  return {
    src: `/images/projects/${folder}/cover.webp`,
    alt: {
      es: `Captura de pantalla de ${name.es}`,
      en: `Screenshot of ${name.en}`,
    },
    placeholder: false,
  };
}

const aseduisName = { es: "ASEDUIS Carnet Digital", en: "ASEDUIS Digital ID Card" };
const pasaportesName = {
  es: "Sistema de Citas para Pasaportes",
  en: "Passport Appointment System",
};
const vocacionalName = {
  es: "Perfil Vocacional Catatumbo — UIS",
  en: "Catatumbo Vocational Profile — UIS",
};
const festivalName = {
  es: "Festival del Egresado UIS",
  en: "UIS Alumni Festival",
};
const ingeviajesName = { es: "Ingeviajes", en: "Ingeviajes" };
const boleteriaName = {
  es: "ASEDUIS Tickets — Software de Boletería",
  en: "ASEDUIS Tickets — Ticketing Software",
};
const iotName = {
  es: "Sistemas Multiagente para Ciberdefensa Activa en IoT",
  en: "Multi-Agent Systems for Active Cyber Defense in IoT",
};

export const projects: Project[] = [
  {
    number: "01",
    slug: "aseduis-carnet-digital",
    kind: "comercial",
    complexity: "complejo",
    name: aseduisName,
    category: {
      es: "Aplicación móvil + Dashboard administrativo",
      en: "Mobile app + Admin dashboard",
    },
    description: {
      es: "Sistema de carnetización digital para egresados, acompañado de una plataforma administrativa para gestionar la información de los afiliados.",
      en: "Digital ID card system for alumni, together with an administrative platform to manage member information.",
    },
    problem: null,
    solution: null,
    features: {
      es: [
        "Carnet digital con QR",
        "Consulta del estado del afiliado",
        "Fecha de vencimiento",
        "Renovación de afiliaciones",
        "Fotografía de perfil con aprobación",
        "Administración de usuarios",
        "Importación masiva mediante Excel",
        "Gestión de estados",
        "Control de roles y permisos",
        "Integración entre aplicación móvil y backend",
      ],
      en: [
        "Digital ID card with QR code",
        "Member status lookup",
        "Expiration date",
        "Membership renewal",
        "Profile photo with approval",
        "User administration",
        "Bulk import from Excel",
        "Status management",
        "Roles and permissions",
        "Mobile app and backend integration",
      ],
    },
    stack: ["React Native", "Expo", "Next.js", "Supabase"],
    status: "listo-lanzamiento",
    demoUrl: null,
    repoUrl: null,
    cover: screenshot("aseduis", aseduisName),
    gallery: [],
  },
  {
    number: "02",
    slug: "sistema-citas-pasaportes",
    kind: "comercial",
    complexity: "complejo",
    name: pasaportesName,
    category: { es: "Sistema de gestión de citas", en: "Appointment management system" },
    context: { es: "Gobernación", en: "Departmental government" },
    description: {
      es: "Plataforma para administrar la asignación de citas de trámites de pasaportes, considerando la capacidad operativa de cada jornada.",
      en: "Platform to manage passport appointment scheduling based on the operational capacity of each working day.",
    },
    problem: null,
    solution: null,
    features: {
      es: [
        "Asignación automática de citas",
        "Configuración de jornadas",
        "Cálculo de capacidad según módulos y minutos de atención",
        "Registro mediante cédula",
        "Lectura mediante dispositivo físico",
        "Registro manual",
        "Soporte para cédula digital",
        "Administración de usuarios y roles",
        "Accesos diferenciados para administración, registro y oficina",
        "Acceso mediante PIN para determinados perfiles",
      ],
      en: [
        "Automatic appointment assignment",
        "Working-day configuration",
        "Capacity calculation by service desks and minutes per appointment",
        "Registration by national ID",
        "ID reading with a physical scanner",
        "Manual registration",
        "Digital ID support",
        "User and role administration",
        "Separate access for administration, registration and office staff",
        "PIN access for specific profiles",
      ],
    },
    stack: ["Next.js", "TypeScript", "Supabase", "Vercel"],
    status: "finalizado",
    demoUrl: null,
    repoUrl: null,
    cover: screenshot("pasaportes", pasaportesName),
    gallery: [],
  },
  {
    number: "03",
    slug: "perfil-vocacional-catatumbo",
    kind: "comercial",
    complexity: "complejo",
    name: vocacionalName,
    category: {
      es: "Plataforma educativa y de orientación vocacional",
      en: "Educational and career guidance platform",
    },
    context: {
      es: "UIS + Ministerio de Educación Nacional",
      en: "UIS + Colombian Ministry of Education",
    },
    description: {
      es: "Herramienta digital para recopilar información y presentar resultados relacionados con la orientación vocacional.",
      en: "Digital tool to collect information and present career guidance results.",
    },
    problem: null,
    solution: null,
    features: {
      es: [
        "Encuestas de varios pasos",
        "Registro de respuestas",
        "Resultados mediante gráficos de radar",
        "Texto a voz para accesibilidad",
        "Dashboard administrativo",
        "Exportación Excel y CSV",
      ],
      en: [
        "Multi-step surveys",
        "Response storage",
        "Results shown as radar charts",
        "Text-to-speech for accessibility",
        "Admin dashboard",
        "Excel and CSV export",
      ],
    },
    stack: ["React", "Vite", "Tailwind CSS", "Supabase", "SheetJS"],
    status: "finalizado",
    demoUrl: null,
    repoUrl: null,
    cover: screenshot("perfil-vocacional", vocacionalName),
    gallery: [],
  },
  {
    number: "05",
    slug: "festival-egresado-uis",
    kind: "comercial",
    complexity: "complejo",
    name: festivalName,
    category: {
      es: "Plataforma de inscripciones y gestión de evento",
      en: "Event registration and management platform",
    },
    context: { es: "ASEDUIS + UIS", en: "ASEDUIS + UIS" },
    description: {
      es: "Plataforma de inscripción y administración del Festival del Egresado UIS: registro de asistentes y acompañantes, pagos en línea, convocatorias del festival y control de entregas e ingreso.",
      en: "Registration and management platform for the UIS Alumni Festival: attendee and guest registration, online payments, festival open calls, and delivery and check-in control.",
    },
    problem: null,
    solution: null,
    // Funcionalidades tomadas de los módulos del código (C:\Proyectos\festival-egresado).
    features: {
      es: [
        "Inscripción por pasos: datos personales, participación, acompañantes, resumen y pago",
        "Pago en línea con Bold y confirmación por webhook",
        "Inscripción a deportes y actividades",
        "Guía de tallas y reporte de camisetas",
        "Convocatorias de emprendimientos, talento cultural y competencia de barismo",
        "Control de entregas e ingreso por QR o cédula",
        "Panel administrativo: inscritos, pagos, actividades y configuración",
        "Reportes y exportación a Excel",
      ],
      en: [
        "Step-by-step registration: personal details, participation, guests, summary and payment",
        "Online payment with Bold and webhook confirmation",
        "Sign-up for sports and activities",
        "T-shirt size guide and report",
        "Open calls for entrepreneurs, cultural talent and a barista competition",
        "Delivery and check-in control by QR or national ID",
        "Admin panel: registrants, payments, activities and settings",
        "Reports and Excel export",
      ],
    },
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Zod", "Bold", "ExcelJS"],
    status: "finalizado",
    demoUrl: null,
    repoUrl: null,
    cover: screenshot("festival-egresado", festivalName),
    gallery: [],
  },
  {
    number: "06",
    slug: "aseduis-tickets-boleteria",
    kind: "comercial",
    complexity: "complejo",
    name: boleteriaName,
    category: {
      es: "Plataforma de boletería y control de acceso a eventos",
      en: "Event ticketing and access control platform",
    },
    context: { es: "ASEDUIS", en: "ASEDUIS" },
    description: {
      es: "Plataforma de boletería para los eventos de ASEDUIS: venta de entradas en línea, verificación de afiliados, pagos, generación de entradas con QR y control de ingreso el día del evento.",
      en: "Ticketing platform for ASEDUIS events: online ticket sales, member verification, payments, QR ticket generation and check-in on event day.",
    },
    problem: null,
    solution: null,
    // Funcionalidades tomadas de los módulos existentes en el código del proyecto
    // (C:\Proyectos\aseduis-tickets). Pendiente de validación por Alejandro.
    features: {
      es: [
        "Catálogo público de eventos y tipos de entrada",
        "Verificación de afiliados activos por cédula",
        "Cotización y creación de órdenes de compra",
        "Pago en línea con Bold y confirmación por webhook",
        "Carga y verificación de comprobantes de pago",
        "Entradas en PDF con código QR",
        "Consulta de la compra por parte del comprador",
        "Control de acceso al evento mediante lectura de QR",
        "Invitaciones gestionadas desde la administración",
        "Envío de entradas por WhatsApp",
        "Panel administrativo: eventos, órdenes, pagos y personas",
        "Roles: administración, operador de pagos y personal de acceso",
        "Reportes y registro de auditoría",
        "Límite de solicitudes para proteger los servicios",
      ],
      en: [
        "Public catalog of events and ticket types",
        "Active member verification by national ID",
        "Quotes and purchase order creation",
        "Online payment with Bold and webhook confirmation",
        "Payment receipt upload and verification",
        "PDF tickets with QR code",
        "Purchase lookup for buyers",
        "Event check-in by QR scanning",
        "Invitations managed from the admin panel",
        "Ticket delivery via WhatsApp",
        "Admin panel: events, orders, payments and people",
        "Roles: administration, payment operator and access staff",
        "Reports and audit log",
        "Rate limiting to protect the services",
      ],
    },
    // Arquitectura tomada de la estructura del repositorio aseduis-tickets. Pendiente de validación.
    architecture: {
      es: [
        "Frontend estático en HTML, CSS y JavaScript: páginas públicas de compra y panel administrativo.",
        "Funciones serverless en Vercel para la API pública, la administración y los webhooks.",
        "Supabase como base de datos y autenticación del personal, con roles por perfil.",
        "Consulta a la base de datos de afiliados para verificar socios activos por cédula.",
        "Pasarela Bold con confirmación de pagos mediante webhook firmado.",
        "Generación de entradas en PDF con código QR (pdf-lib y qrcode).",
      ],
      en: [
        "Static frontend in HTML, CSS and JavaScript: public purchase pages and admin panel.",
        "Serverless functions on Vercel for the public API, administration and webhooks.",
        "Supabase as database and staff authentication, with profile-based roles.",
        "Lookup against the members database to verify active members by national ID.",
        "Bold payment gateway with payment confirmation through a signed webhook.",
        "PDF ticket generation with QR codes (pdf-lib and qrcode).",
      ],
    },
    stack: ["HTML", "CSS", "JavaScript", "Supabase", "Vercel", "Bold", "pdf-lib", "QRCode"],
    status: "en-produccion",
    demoUrl: "https://aseduis-tickets-eight.vercel.app/",
    repoUrl: null,
    cover: screenshot("boleteria", boleteriaName),
    gallery: [],
    pending: [
      "Validar lista de funcionalidades y arquitectura.",
      "Confirmar si el envío por WhatsApp es automático o asistido.",
    ],
  },
  {
    number: "07",
    slug: "ingeviajes",
    kind: "comercial",
    complexity: "sencillo",
    name: ingeviajesName,
    category: {
      es: "Herramientas web para agencia de viajes",
      en: "Web tools for a travel agency",
    },
    description: {
      es: "Desarrollo de herramientas digitales para facilitar procesos de cotización y gestión de servicios turísticos.",
      en: "Digital tools that simplify quoting and the management of travel services.",
    },
    problem: null,
    solution: null,
    features: {
      es: [
        "Cotizador de vuelos",
        "Cotizador de servicios",
        "Cálculo de márgenes",
        "Cálculo de impuestos",
        "Generación de cotizaciones",
        "Impresión de documentos",
        "Generador de vouchers",
      ],
      en: [
        "Flight quote calculator",
        "Service quote calculator",
        "Margin calculation",
        "Tax calculation",
        "Quote generation",
        "Document printing",
        "Voucher generator",
      ],
    },
    stack: ["HTML", "CSS", "JavaScript"],
    status: "en-lanzamiento",
    demoUrl: "https://ingeviajes-snowy.vercel.app/",
    repoUrl: null,
    cover: screenshot("ingeviajes", ingeviajesName),
    gallery: [],
  },
  {
    number: "08",
    slug: "investigacion-multiagente-iot",
    kind: "investigacion",
    complexity: "complejo",
    name: iotName,
    category: {
      es: "Investigación académica y tecnológica",
      en: "Academic and technology research",
    },
    context: {
      es: "Trabajo de grado – Ingeniería de Sistemas UIS",
      en: "Undergraduate thesis – Systems Engineering, UIS",
    },
    description: {
      es: "Análisis sistémico y caracterización del estado del arte en arquitecturas multiagente (MAS) para la implementación de estrategias de ciberdefensa activa en redes IoT de alta densidad.",
      en: "Systemic analysis and state-of-the-art characterization of multi-agent system (MAS) architectures for active cyber defense strategies in high-density IoT networks.",
    },
    problem: null,
    solution: null,
    features: {
      es: [
        "Sistemas multiagente",
        "Internet de las cosas",
        "Ciberdefensa activa",
        "Arquitecturas distribuidas",
        "Revisión de literatura",
        "Scoping Review",
        "Metodología PRISMA-ScR",
      ],
      en: [
        "Multi-agent systems",
        "Internet of Things",
        "Active cyber defense",
        "Distributed architectures",
        "Literature review",
        "Scoping review",
        "PRISMA-ScR methodology",
      ],
    },
    stack: [],
    status: "investigacion",
    demoUrl: null,
    repoUrl: null,
    cover: placeholderImage("investigacion-iot", iotName),
    gallery: [],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Proyecto anterior y siguiente (circular) para la navegación del detalle. */
export function getAdjacentProjects(slug: string): { prev: Project; next: Project } {
  const i = projects.findIndex((p) => p.slug === slug);
  const n = projects.length;
  return { prev: projects[(i - 1 + n) % n], next: projects[(i + 1) % n] };
}

export const commercialProjects = projects.filter((p) => p.kind === "comercial");
export const researchProjects = projects.filter((p) => p.kind === "investigacion");
