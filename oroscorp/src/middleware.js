import { NextResponse } from "next/server";

const ROTAS_PUBLICAS = ["/", "/trocar_senha", "/cadastrarAdm"];

export function middleware(request) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const token = request.cookies.get("token")?.value;
  const usuarioCookie = request.cookies.get("usuario")?.value;

  const ehRotaPublica = ROTAS_PUBLICAS.includes(pathname);

  if (!ehRotaPublica && !token) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (!ehRotaPublica && usuarioCookie) {
    try {
      JSON.parse(usuarioCookie);
    } catch {
      const response = NextResponse.redirect(new URL("/", request.url));
      response.cookies.delete("token");
      response.cookies.delete("usuario");
      return response;
    }
  }

  if (pathname === "/" && token) {
    return NextResponse.redirect(new URL("/home", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};