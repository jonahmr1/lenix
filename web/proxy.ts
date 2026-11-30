import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/supabase/middleware'
import { toneBasePath, toneOrigin } from '@/lib/tone/routing'

export async function proxy(request: NextRequest) {
  const host = request.headers.get('host')?.split(':')[0]
  const { pathname } = request.nextUrl
  const isTonePath = pathname === '/tone' || pathname.startsWith('/tone/')
  const isToneHost = toneBasePath(host ?? null) === ''

  if (
    isTonePath &&
    (isToneHost || host === 'lenix.dev' || host === 'www.lenix.dev')
  ) {
    const target = new URL(toneOrigin)
    target.pathname = pathname.slice(5) || '/'
    target.search = request.nextUrl.search
    return NextResponse.redirect(target, 308)
  }

  if (isToneHost) {
    if (
      pathname === '/' ||
      pathname.startsWith('/playlist/') ||
      pathname === '/manifest.webmanifest'
    ) {
      const destination = request.nextUrl.clone()
      destination.pathname = `/tone${pathname === '/' ? '' : pathname}`
      return createClient(request, destination)
    }
    if (
      pathname === '/contact' ||
      pathname === '/legal' ||
      pathname === '/docs' ||
      pathname.startsWith('/docs/')
    ) {
      const target = new URL('https://lenix.dev')
      target.pathname = pathname
      target.search = request.nextUrl.search
      return NextResponse.redirect(target, 308)
    }
  }

  return isTonePath ? createClient(request) : NextResponse.next()
}

export const config = {
  matcher: [
    '/',
    '/tone/:path*',
    '/playlist/:path*',
    '/manifest.webmanifest',
    '/contact',
    '/legal',
    '/docs/:path*',
  ],
}
