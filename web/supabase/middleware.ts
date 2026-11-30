import { createServerClient } from '@supabase/ssr'
import { type NextRequest, NextResponse } from 'next/server'
import { supabaseKey, supabaseUrl } from './common'

export const createClient = async (request: NextRequest, destination?: URL) => {
  const createResponse = () =>
    destination
      ? NextResponse.rewrite(destination, {
          request: { headers: request.headers },
        })
      : NextResponse.next({ request: { headers: request.headers } })
  let supabaseResponse = createResponse()

  const supabase = createServerClient(supabaseUrl!, supabaseKey!, {
    cookies: {
      getAll() {
        return request.cookies.getAll()
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        )
        supabaseResponse = createResponse()
        cookiesToSet.forEach(({ name, value, options }) =>
          supabaseResponse.cookies.set(name, value, options)
        )
        Object.entries(headers).forEach(([name, value]) =>
          supabaseResponse.headers.set(name, value)
        )
      },
    },
  })

  // Refresh cookies before Server Components read them. The page verifies
  // the current user separately; this helper is not an authorization check.
  try {
    await supabase.auth.getClaims()
  } catch {
    // Keep the sign-in screen available during an auth-service outage.
  }
  supabaseResponse.headers.set('Cache-Control', 'private, no-store')
  return supabaseResponse
}
