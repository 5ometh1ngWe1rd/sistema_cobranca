import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET ?? process.env.AUTH_SECRET,
  });

  const language = request.nextUrl.pathname.split("/")[1];
  const redirectTo = (pathname: string) => {
    const url = request.nextUrl.clone();
    url.pathname = pathname;
    url.search = "";
    return NextResponse.redirect(url);
  };

  if (!token) return redirectTo(`/${language}/signin`);

  const roles = token.user?.roles ?? [];
  const hasOperatorAccess = roles.some(
    ({ role, active, blocked }) => role === "OPERATOR" && active && !blocked
  );
  const hasSystemAccess = roles.some(
    ({ role, active, blocked }) => (role === "SUPERVISOR" || role === "ADMIN") && active && !blocked
  );
  const isSystemRoute = request.nextUrl.pathname.startsWith(`/${language}/system`);

  if ((isSystemRoute && hasSystemAccess) || (!isSystemRoute && hasOperatorAccess)) {
    return NextResponse.next();
  }

  if (isSystemRoute && hasOperatorAccess) return redirectTo(`/${language}/operator`);
  if (!isSystemRoute && hasSystemAccess) return redirectTo(`/${language}/system/dashboard`);

  return redirectTo(`/${language}/signin`);
}

export const config = {
  matcher: ["/ptBr/system/:path*", "/enUs/system/:path*", "/ptBr/operator/:path*", "/enUs/operator/:path*"],
};
