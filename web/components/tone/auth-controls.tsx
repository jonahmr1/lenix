'use client'

import { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { toast } from 'sonner'
import { GoogleLogoIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { createClient } from '@/supabase/client'

export function AuthControls() {
  const [pending, setPending] = useState(false)
  const searchParams = useSearchParams()
  const message = searchParams.has('auth-code-error')
    ? 'Sign-in wasn’t completed. Please try again.'
    : null
  useEffect(() => {
    if (!message) return
    const id = toast.error(message, { id: 'tone-auth-error' })
    return () => {
      toast.dismiss(id)
    }
  }, [message])

  async function signIn() {
    if (pending) return
    setPending(true)
    toast.dismiss('tone-auth-error')
    try {
      const { data, error } = await createClient().auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
          skipBrowserRedirect: true,
        },
      })
      if (error || !data.url) throw new Error('Sign-in unavailable')
      const returnTo = window.location.pathname
      document.cookie = `tone_return_to=${returnTo}; Path=/auth/callback; Max-Age=600; SameSite=Lax${window.location.protocol === 'https:' ? '; Secure' : ''}`
      window.location.assign(data.url)
    } catch {
      toast.error('Couldn’t open Google sign-in. Please try again.', {
        id: 'tone-auth-error',
      })
      setPending(false)
    }
  }

  return (
    <Button
      type='button'
      className='h-10 gap-2 px-3 text-sm'
      disabled={pending}
      aria-busy={pending}
      onClick={signIn}
    >
      {pending ? (
        <Spinner aria-hidden='true' />
      ) : (
        <GoogleLogoIcon aria-hidden='true' />
      )}
      {pending ? 'Opening Google…' : 'Continue with Google'}
    </Button>
  )
}
