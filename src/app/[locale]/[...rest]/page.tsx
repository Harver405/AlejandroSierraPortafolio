import { notFound } from "next/navigation";

/** Cualquier ruta desconocida dentro de un idioma muestra la 404 con marca. */
export default function CatchAll() {
  notFound();
}
