import type { ServiceCategory } from "@/types";

/** `icon` corresponde al nombre de un icono de lucide-react. */
export const services: ServiceCategory[] = [
  {
    id: "web",
    icon: "Globe",
    title: { es: "Desarrollo web", en: "Web development" },
    description: {
      es: "Sitios y aplicaciones web rápidas, responsive y fáciles de administrar.",
      en: "Fast, responsive websites and web apps that are easy to manage.",
    },
    items: {
      es: [
        "Páginas web corporativas",
        "Landing pages",
        "Sitios institucionales",
        "Aplicaciones web",
        "Dashboards",
        "Sistemas administrativos",
      ],
      en: [
        "Corporate websites",
        "Landing pages",
        "Institutional websites",
        "Web applications",
        "Dashboards",
        "Administrative systems",
      ],
    },
  },
  {
    id: "mobile",
    icon: "Smartphone",
    title: { es: "Desarrollo móvil", en: "Mobile development" },
    description: {
      es: "Aplicaciones móviles conectadas a tus datos y procesos.",
      en: "Mobile apps connected to your data and processes.",
    },
    items: {
      es: [
        "Aplicaciones Android",
        "Aplicaciones multiplataforma",
        "Carnets digitales",
        "Sistemas QR",
        "Aplicaciones conectadas a bases de datos",
      ],
      en: [
        "Android apps",
        "Cross-platform apps",
        "Digital ID cards",
        "QR systems",
        "Database-connected apps",
      ],
    },
  },
  {
    id: "custom",
    icon: "LayoutDashboard",
    title: { es: "Sistemas personalizados", en: "Custom systems" },
    description: {
      es: "Herramientas a la medida de la operación de cada organización.",
      en: "Tools built around each organization's operations.",
    },
    items: {
      es: [
        "Sistemas de inscripción",
        "Gestión de usuarios",
        "Control de acceso",
        "Sistemas de citas",
        "Gestión de eventos",
        "Plataformas de encuestas",
        "Sistemas administrativos",
      ],
      en: [
        "Registration systems",
        "User management",
        "Access control",
        "Appointment systems",
        "Event management",
        "Survey platforms",
        "Administrative systems",
      ],
    },
  },
  {
    id: "automation",
    icon: "Workflow",
    title: { es: "Automatización e integraciones", en: "Automation & integrations" },
    description: {
      es: "Procesos repetitivos convertidos en flujos automáticos.",
      en: "Repetitive processes turned into automated flows.",
    },
    items: {
      es: [
        "Automatización de procesos",
        "Integración de APIs",
        "Envío de correos",
        "Procesamiento de Excel y CSV",
        "Integración de pasarelas de pago",
        "Generación de documentos",
      ],
      en: [
        "Process automation",
        "API integration",
        "Email delivery",
        "Excel and CSV processing",
        "Payment gateway integration",
        "Document generation",
      ],
    },
  },
  {
    id: "backend",
    icon: "Database",
    title: { es: "Backend y bases de datos", en: "Backend & databases" },
    description: {
      es: "La base segura sobre la que funcionan tus aplicaciones.",
      en: "The secure foundation your applications run on.",
    },
    items: {
      es: [
        "Diseño de bases de datos",
        "Autenticación",
        "Autorización",
        "Roles y permisos",
        "Integración de servicios",
        "Seguridad y políticas de acceso",
      ],
      en: [
        "Database design",
        "Authentication",
        "Authorization",
        "Roles and permissions",
        "Service integration",
        "Security and access policies",
      ],
    },
  },
];
