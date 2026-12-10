import { NextResponse, type NextRequest } from "next/server";

const LOCALES = ["en", "es"];

/** Sin idioma en la dirección: según el navegador del visitante (español si lo prefiere, inglés si no). */
function pick(header: string | null) {
  for (const part of (header ?? "").split(",")) {
    const tag = part.trim().split(";")[0].toLowerCase();
    if (tag.startsWith("es")) return "es";
    if (tag.startsWith("en")) return "en";
  }
  return "en";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (LOCALES.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;
  request.nextUrl.pathname = `/${pick(request.headers.get("accept-language"))}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Se salta lo interno de Next y cualquier archivo con extensión (vídeos, imágenes, sitemap, robots).
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
