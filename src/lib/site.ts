/**
 * URL pública del sitio, usada en canónicas, sitemap, robots, Open Graph y datos estructurados.
 * En Vercel se define NEXT_PUBLIC_SITE_URL (Sesión 11). Mientras tanto se usa la URL local.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
