import type { Localized } from "@/types";

/**
 * Condiciones de contratación (lineamientos comerciales informativos, no un contrato).
 * `icon` = nombre de ícono Lucide registrado en src/components/sections/conditions.tsx.
 */
export interface ConditionGroup {
  id: string;
  icon: string;
  title: Localized;
  items: Localized<string[]>;
}

export const conditions: ConditionGroup[] = [
  {
    id: "alcance",
    icon: "Target",
    title: { es: "Alcance", en: "Scope" },
    items: {
      es: [
        "Cada desarrollo se realiza según los requerimientos acordados.",
        "Las funcionalidades adicionales pueden generar costos.",
        "El alcance y los entregables se definen antes de comenzar.",
      ],
      en: [
        "Each project is built according to the agreed requirements.",
        "Additional features may have extra costs.",
        "Scope and deliverables are defined before work begins.",
      ],
    },
  },
  {
    id: "infraestructura",
    icon: "Server",
    title: { es: "Dominios, hosting y bases de datos", en: "Domains, hosting and databases" },
    items: {
      es: [
        "Los dominios requeridos por cada proyecto son un gasto adicional a cargo del cliente.",
        "Las bases de datos y los recursos de infraestructura requeridos son un gasto adicional a cargo del cliente.",
        "Hosting, servidores y almacenamiento se cotizan según las necesidades.",
        "Las renovaciones de dominios y servicios externos corren por cuenta del cliente, salvo acuerdo diferente.",
        "Los servicios gratuitos pueden tener limitaciones y cambiar sus condiciones.",
      ],
      en: [
        "Domains required by each project are an additional cost paid by the client.",
        "Databases and infrastructure resources required are an additional cost paid by the client.",
        "Hosting, servers and storage are quoted according to needs.",
        "Renewals of domains and external services are paid by the client, unless agreed otherwise.",
        "Free services may have limitations and change their terms.",
      ],
    },
  },
  {
    id: "servicios-externos",
    icon: "Plug",
    title: { es: "Servicios externos", en: "External services" },
    items: {
      es: [
        "APIs, pasarelas de pago, correo electrónico, mapas y herramientas externas pueden generar costos.",
        "Las comisiones de las transacciones no están incluidas.",
        "La disponibilidad de los servicios externos depende de sus proveedores.",
      ],
      en: [
        "APIs, payment gateways, email, maps and external tools may have costs.",
        "Transaction fees are not included.",
        "The availability of external services depends on their providers.",
      ],
    },
  },
  {
    id: "mantenimiento",
    icon: "Wrench",
    title: { es: "Mantenimiento y soporte", en: "Maintenance and support" },
    items: {
      es: [
        "El mantenimiento posterior se acuerda por separado.",
        "Las nuevas funcionalidades no forman parte del soporte correctivo.",
        "Las actualizaciones y ampliaciones pueden generar costos.",
        "Los horarios y tiempos de respuesta se establecen en el acuerdo.",
      ],
      en: [
        "Ongoing maintenance is agreed separately.",
        "New features are not part of corrective support.",
        "Updates and extensions may have costs.",
        "Support hours and response times are set in the agreement.",
      ],
    },
  },
  {
    id: "seguridad",
    icon: "ShieldCheck",
    title: { es: "Seguridad", en: "Security" },
    items: {
      es: [
        "Autenticación y permisos configurados según los requerimientos.",
        "Gestión de roles.",
        "Protección de la información.",
        "Copias de seguridad según la infraestructura contratada.",
        "Administración responsable de credenciales.",
      ],
      en: [
        "Authentication and permissions set up according to requirements.",
        "Role management.",
        "Information protection.",
        "Backups according to the contracted infrastructure.",
        "Responsible credential management.",
      ],
    },
  },
  {
    id: "pagos",
    icon: "CalendarClock",
    title: { es: "Pagos y entregas", en: "Payments and delivery" },
    items: {
      es: [
        "Esquema estándar: 50 % de anticipo para iniciar y 50 % contra entrega, antes del despliegue en producción.",
        "Precios expresados en pesos colombianos (COP). Como persona natural no responsable de IVA, no se aplica este impuesto.",
        "El valor se determina según el alcance y los tiempos dependen de la complejidad.",
        "Las condiciones de pago se confirman por escrito antes de comenzar.",
        "Los cambios de alcance pueden modificar costos y fechas.",
      ],
      en: [
        "Standard terms: 50% upfront to start and 50% on delivery, before the production deployment.",
        "Prices are in Colombian pesos (COP). As an individual not registered for VAT (IVA), no VAT is charged.",
        "The price is set by scope and timelines depend on complexity.",
        "Payment terms are confirmed in writing before work begins.",
        "Scope changes may affect costs and dates.",
      ],
    },
  },
  {
    id: "propiedad",
    icon: "FileKey",
    title: { es: "Propiedad y entrega", en: "Ownership and handover" },
    items: {
      es: [
        "Una vez completado el pago total, la propiedad intelectual y el código fuente pasan a ser 100 % del cliente: no quedas atado al desarrollador si luego decides crecer con tu propio equipo.",
        "La documentación a entregar se define en el acuerdo.",
        "Se definen las credenciales y los accesos que recibe el cliente.",
        "Se respetan las licencias de terceros.",
        "Se establece el tratamiento de la información y los datos.",
      ],
      en: [
        "Once the project is fully paid, the intellectual property and source code belong 100% to the client: you are not tied to the developer if you later grow your own team.",
        "The documentation to be delivered is defined in the agreement.",
        "The credentials and access the client receives are defined.",
        "Third-party licenses are respected.",
        "How information and data are handled is agreed.",
      ],
    },
  },
];
