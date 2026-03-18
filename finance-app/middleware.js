import { NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { updateSession } from '@/lib/supabase/middleware'

// Middleware que Next.js carga automáticamente si está en la raíz del proyecto
export async function middleware(request) {
  console.log('🔒 Middleware executing for:', request.nextUrl.pathname);

  // Crear cliente para verificar autenticación real
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        get(name) {
          return request.cookies.get(name)?.value
        }
      }
    }
  );

  // Obtener usuario actual
  const { data: { user }, error } = await supabase.auth.getUser();
  const isAuthenticated = user && !error;
  
  console.log('🔒 User status:', isAuthenticated ? 'authenticated' : 'not authenticated');

  // Si no hay usuario y se intenta acceder al dashboard -> redirect a /login
  if (!isAuthenticated && request.nextUrl.pathname.startsWith('/dashboard')) {
    console.log('🔒 Redirecting to login: no user found');
    return NextResponse.redirect(new URL('/login', request.url));
  }

  // Si hay usuario y navega al login -> redirect a /dashboard
  if (isAuthenticated && request.nextUrl.pathname.startsWith('/login')) {
    console.log('🔒 Redirecting to dashboard: user authenticated');
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  console.log('🔒 Middleware passed, updating session...');
  // Actualizar sesión con middleware de Supabase
  return await updateSession(request);
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
