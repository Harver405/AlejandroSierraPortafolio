import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // Todas las rutas excepto API, archivos internos de Next.js y archivos estáticos
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
