import type { ComplementaryService, Package } from "@/types";

/**
 * ============================================================
 *  PRECIOS — ARCHIVO CENTRAL (pesos colombianos, COP)
 * ============================================================
 *  Edita aquí los valores. Todo el sitio los toma de este archivo.
 *
 *  - `from`: valor mínimo en COP (sin puntos ni símbolos).
 *  - `to`:   valor máximo en COP, o `null` para mostrar "Desde ...".
 *
 *  Son PRECIOS DE REFERENCIA del mercado freelance colombiano
 *  (consulta diciembre de 2026). No incluyen dominio, hosting,
 *  bases de datos adicionales ni servicios de terceros
 *  (ver Condiciones de contratación). Ajustarlos antes de publicar.
 * ============================================================
 */
export const PRICING_CURRENCY = "COP" as const;
export const PRICES_ARE_REFERENTIAL = true;

/** Lo que NO incluye ningún paquete. Se muestra junto a los precios. */
export const priceExclusions = {
  es: "Los precios no incluyen dominios, hosting, bases de datos ni servicios de terceros. Estos costos corren por cuenta del cliente.",
  en: "Prices do not include domains, hosting, databases or third-party services. These costs are paid by the client.",
} as const;

export const packages: Package[] = [
  {
    id: "landing-page",
    number: "01",
    complexity: "sencillo",
    name: { es: "Landing Page", en: "Landing Page" },
    summary: {
      es: "Una página de una sola sección para presentar tu negocio y convertir visitas en contactos por WhatsApp.",
      en: "A single-page site that presents your business and turns visits into WhatsApp contacts.",
    },
    audience: {
      es: "Para profesionales, emprendimientos y negocios que necesitan presentar sus servicios.",
      en: "For professionals, startups and businesses that need to present their services.",
    },
    includes: {
      es: [
        "Diseño personalizado",
        "Diseño responsive",
        "Secciones informativas",
        "Botones de contacto",
        "Integración con WhatsApp",
        "SEO básico",
        "Despliegue inicial",
      ],
      en: [
        "Custom design",
        "Responsive design",
        "Informational sections",
        "Contact buttons",
        "WhatsApp integration",
        "Basic SEO",
        "Initial deployment",
      ],
    },
    scopeDependent: false,
    price: { from: 1_200_000, to: 2_500_000 },
    timeline: { es: "1 a 3 semanas", en: "1 to 3 weeks" },
  },
  {
    id: "web-profesional",
    number: "02",
    complexity: "sencillo",
    name: { es: "Web Profesional", en: "Professional Website" },
    summary: {
      es: "Sitio de varias páginas con formularios, integraciones y SEO para una presencia institucional completa.",
      en: "Multi-page website with forms, integrations and SEO for a complete institutional presence.",
    },
    audience: {
      es: "Para empresas e instituciones que necesitan una presencia digital completa.",
      en: "For companies and institutions that need a complete digital presence.",
    },
    includes: {
      es: [
        "Sitio web multipágina",
        "Diseño personalizado",
        "Secciones institucionales",
        "Formularios",
        "Integraciones",
        "SEO",
        "Optimización",
        "Despliegue",
      ],
      en: [
        "Multi-page website",
        "Custom design",
        "Institutional sections",
        "Forms",
        "Integrations",
        "SEO",
        "Optimization",
        "Deployment",
      ],
    },
    scopeDependent: false,
    price: { from: 3_000_000, to: 6_500_000 },
    timeline: { es: "3 a 6 semanas", en: "3 to 6 weeks" },
    highlighted: true,
  },
  {
    id: "sistemas-web",
    number: "03",
    complexity: "complejo",
    name: { es: "Sistemas Web", en: "Web Systems" },
    summary: {
      es: "Aplicación web a la medida con usuarios, roles, panel administrativo y reportes para digitalizar un proceso.",
      en: "Custom web application with users, roles, an admin panel and reports to digitize a process.",
    },
    audience: {
      es: "Para organizaciones que necesitan digitalizar procesos.",
      en: "For organizations that need to digitize their processes.",
    },
    includes: {
      es: [
        "Autenticación",
        "Panel administrativo",
        "Gestión de usuarios",
        "Roles y permisos",
        "Bases de datos",
        "Formularios",
        "Reportes",
        "Integraciones",
        "Automatizaciones",
      ],
      en: [
        "Authentication",
        "Admin panel",
        "User management",
        "Roles and permissions",
        "Databases",
        "Forms",
        "Reports",
        "Integrations",
        "Automations",
      ],
    },
    scopeDependent: true,
    price: { from: 8_000_000, to: null },
    timeline: { es: "Según alcance", en: "Depends on scope" },
  },
  {
    id: "aplicaciones-moviles",
    number: "04",
    complexity: "complejo",
    name: { es: "Aplicaciones Móviles", en: "Mobile Apps" },
    summary: {
      es: "App para Android e iOS conectada a tu backend, lista para publicarse en las tiendas.",
      en: "Android and iOS app connected to your backend, ready for store publishing.",
    },
    audience: {
      es: "Para organizaciones que requieren aplicaciones móviles.",
      en: "For organizations that need mobile applications.",
    },
    includes: {
      es: [
        "Desarrollo con React Native y Expo",
        "Interfaces móviles",
        "Integración con backend",
        "Gestión de usuarios",
        "Funcionalidades personalizadas",
        "Pruebas",
        "Preparación para publicación",
      ],
      en: [
        "Built with React Native and Expo",
        "Mobile interfaces",
        "Backend integration",
        "User management",
        "Custom features",
        "Testing",
        "Store publishing preparation",
      ],
    },
    scopeDependent: true,
    price: { from: 15_000_000, to: null },
    timeline: { es: "Según alcance", en: "Depends on scope" },
  },
];

export const complementaryServices: ComplementaryService[] = [
  {
    id: "mantenimiento",
    name: { es: "Mantenimiento", en: "Maintenance" },
    price: { from: 300_000, to: null },
    unit: { es: "mensual", en: "monthly" },
  },
  {
    id: "soporte",
    name: { es: "Soporte", en: "Support" },
    price: null,
    unit: null,
  },
  {
    id: "nuevas-funcionalidades",
    name: { es: "Nuevas funcionalidades", en: "New features" },
    price: { from: 80_000, to: null },
    unit: { es: "por hora", en: "per hour" },
  },
  {
    id: "automatizaciones",
    name: { es: "Automatizaciones", en: "Automations" },
    price: null,
    unit: null,
  },
  {
    id: "integraciones",
    name: { es: "Integraciones", en: "Integrations" },
    price: null,
    unit: null,
  },
  {
    id: "infraestructura",
    name: { es: "Administración de infraestructura", en: "Infrastructure management" },
    price: null,
    unit: null,
  },
  {
    id: "actualizaciones",
    name: { es: "Actualizaciones", en: "Updates" },
    price: null,
    unit: null,
  },
];
