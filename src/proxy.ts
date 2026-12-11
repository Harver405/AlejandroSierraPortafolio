import { type NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { projects } from "./data/projects";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);
const SLUGS = new Set(projects.map((p) => p.slug));
const DETAIL = /^\/(es|en)\/(?:proyectos|projects)\/([^/]+)\/?$/;

export default function proxy(request: NextRequest) {
  // Un proyecto inexistente responde 404 real (la página dinámica respondería 200 al hacer streaming).
  const match = DETAIL.exec(request.nextUrl.pathname);
  if (match && !SLUGS.has(decodeURIComponent(match[2]))) {
    return NextResponse.rewrite(new URL(`/${match[1]}/no-encontrado`, request.url));
  }
  return intl(request);
}

export const config = {
  // Todas las rutas excepto API, archivos internos de Next.js y archivos estáticos
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
