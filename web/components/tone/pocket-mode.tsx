import { toast } from 'sonner'
import { useEffect } from 'react'
import { useApp } from '@/app/tone/provider'
import { DrawerTitle } from '@/components/ui/drawer'
import { ShimmeringText } from '@/components/ncdai/shimmering-text'
import {
  SlideToUnlock,
  SlideToUnlockHandle,
  SlideToUnlockText,
  SlideToUnlockTrack,
} from '@/components/ncdai/slide-to-unlock'
export function PocketMode() {
  const { state, setState } = useApp()
  useEffect(() => {
    let active = true
    let lock: WakeLockSentinel | undefined
    async function keepAwake() {
      if (document.visibilityState !== 'visible') return
      try {
        const next = await navigator.wakeLock.request('screen')
        if (active) lock = next
        else await next.release()
      } catch {
        if (active)
          toast.error('Screen wake lock unavailable. Your phone may auto-lock.')
      }
    }
    void keepAwake()
    document.addEventListener('visibilitychange', keepAwake)
    return () => {
      active = false
      document.removeEventListener('visibilitychange', keepAwake)
      void lock?.release()
    }
  }, [])
  useEffect(() => {
    if (state.pocketMode !== 'unlock') return
    const timer = window.setTimeout(
      () => setState(previous => ({ ...previous, pocketMode: 'locked' })),
      5000
    )
    return () => window.clearTimeout(timer)
  }, [state.pocketMode, setState])
  return (
    <div
      data-pocket-mode
      data-vaul-no-drag
      className='absolute inset-0 z-10 grid touch-none place-items-center bg-black text-white select-none'
    >
      <meta name='theme-color' content='#000000' />
      <DrawerTitle className='sr-only'>Pocket mode</DrawerTitle>
      {state.pocketMode === 'locked' ? (
        <button
          type='button'
          className='absolute inset-0 touch-none'
          aria-label='Double-tap to show unlock slider'
          onDoubleClick={() =>
            setState(previous => ({ ...previous, pocketMode: 'unlock' }))
          }
          onKeyDown={event => {
            if (event.key === 'Enter')
              setState(previous => ({ ...previous, pocketMode: 'unlock' }))
          }}
        />
      ) : (
        <SlideToUnlock
          className='dark absolute bottom-1/4 w-2/3 max-w-72 rounded-full'
          onUnlock={() =>
            setState(previous => ({ ...previous, pocketMode: null }))
          }
        >
          <SlideToUnlockTrack>
            <SlideToUnlockText>
              <ShimmeringText text='Slide to unlock' />
            </SlideToUnlockText>
            <SlideToUnlockHandle
              role='button'
              tabIndex={0}
              aria-label='Unlock pocket mode'
              className='rounded-full'
              onKeyDown={event => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  setState(previous => ({ ...previous, pocketMode: null }))
                }
              }}
            />
          </SlideToUnlockTrack>
        </SlideToUnlock>
      )}
    </div>
  )
}
