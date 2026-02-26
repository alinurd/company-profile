import { NextResponse } from 'next/server';

export function middleware(request) {
  const isAdminRoute = request.nextUrl.pathname.startsWith('/admin');
  const isLoginPage = request.nextUrl.pathname === '/admin/login';
  
  // Get token from cookies
  const token = request.cookies.get('admin_token')?.value;
  const isAuthenticated = token === 'authenticated'; // Simple auth for demo

  // Redirect to login if not authenticated and trying to access admin
  if (isAdminRoute && !isLoginPage && !isAuthenticated) {
    return NextResponse.redirect(new URL('/admin/login', request.url));
  }

  // Redirect to dashboard if already authenticated and trying to access login
  if (isLoginPage && isAuthenticated) {
    return NextResponse.redirect(new URL('/admin/dashboard', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/admin/:path*',
};