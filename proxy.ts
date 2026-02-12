import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// 需要登录验证的路由
const protectedRoutes = ['/posts/new', '/posts/'];

export function proxy(request: NextRequest) {
  const sessionId = request.cookies.get('session')?.value;
  const { pathname } = request.nextUrl;

  // 检查是否是受保护的路由
  const isProtectedRoute = protectedRoutes.some(route => pathname.startsWith(route));

  // 如果是受保护的路由且没有 session，重定向到登录页
  if (isProtectedRoute && !sessionId) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // 跳过静态文件和 API 路由
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
