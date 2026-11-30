import { toneBasePath } from '@/lib/tone/routing'
import { playlistPathSchema } from '@/lib/tone/validation'
import { createClient } from '@/supabase/server'
import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams, host, protocol } = new URL(request.url)
  const forwardedHost =
    request.headers.get('x-forwarded-host') ??
    request.headers.get('host') ??
    host
  const forwardedProtocol =
    request.headers.get('x-forwarded-proto') ?? protocol.slice(0, -1)
  const origin = `${forwardedProtocol}://${forwardedHost}`
  const code = searchParams.get('code')
  const cookieStore = await cookies()
  const savedPath = cookieStore.get('tone_return_to')?.value
  const basePath = toneBasePath(forwardedHost)
  const home = basePath || '/'
  const returnTo = playlistPathSchema.safeParse(savedPath).data ?? home
  cookieStore.set('tone_return_to', '', { path: '/auth/callback', maxAge: 0 })
  const requested = searchParams.get('next') ?? returnTo
  const playlist = playlistPathSchema.safeParse(requested).data
  const next = playlist
    ? `${basePath}/playlist/${playlist.split('/').at(-1)}`
    : home

  if (code) {
    const supabase = createClient(cookieStore)
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) {
      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  // return the user to an error page with instructions
  return NextResponse.redirect(`${origin}${home}?auth-code-error=sign_in`)
}
