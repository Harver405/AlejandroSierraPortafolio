import type { ProcessStep } from "@/types";

/** Etapas del proceso de desarrollo (sección "Cómo trabajo"). */
export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: { es: "Análisis", en: "Analysis" },
    description: {
      es: "Identificación de necesidades, objetivos y requerimientos.",
      en: "Understanding needs, goals and requirements.",
    },
  },
  {
    number: "02",
    title: { es: "Planeación", en: "Planning" },
    description: {
      es: "Definición del alcance, funcionalidades, tecnologías y arquitectura.",
      en: "Defining scope, features, technologies and architecture.",
    },
  },
  {
    number: "03",
    title: { es: "Diseño", en: "Design" },
    description: {
      es: "Diseño de interfaces y experiencia de usuario.",
      en: "Interface and user experience design.",
    },
  },
  {
    number: "04",
    title: { es: "Desarrollo", en: "Development" },
    description: {
      es: "Construcción del frontend, backend, bases de datos e integraciones.",
      en: "Building the frontend, backend, databases and integrations.",
    },
  },
  {
    number: "05",
    title: { es: "Pruebas", en: "Testing" },
    description: {
      es: "Validación de funcionalidades, permisos, formularios y procesos.",
      en: "Validating features, permissions, forms and workflows.",
    },
  },
  {
    number: "06",
    title: { es: "Implementación", en: "Deployment" },
    description: {
      es: "Configuración, despliegue y entrega del sistema.",
      en: "Configuration, deployment and handover of the system.",
    },
  },
  {
    number: "07",
    title: { es: "Soporte", en: "Support" },
    description: {
      es: "Mantenimiento y mejoras posteriores según el acuerdo comercial.",
      en: "Maintenance and later improvements under the service agreement.",
    },
  },
];
