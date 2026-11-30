import { Fredoka } from 'next/font/google'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import type { Tables } from '@/supabase/types'

const wordmark = Fredoka({ subsets: ['latin'], weight: '700' })

export function Hero({
  profile,
}: {
  profile: Pick<
    Tables<'portfolio'>,
    'name' | 'role' | 'headline' | 'availability'
  >
}) {
  return (
    <header className='relative isolate flex flex-1 items-center pt-13 pb-18 min-[801px]:pt-22 min-[801px]:pb-[110px] 2xl:pb-[170px]'>
      <svg
        className='pointer-events-none absolute inset-0 -z-10 h-full w-full'
        viewBox='0 0 1440 650'
        fill='none'
        preserveAspectRatio='none'
        aria-hidden='true'
        focusable='false'
      >
        <defs>
          <linearGradient
            id='ribbon-fold'
            x1='1300'
            y1='90'
            x2='1020'
            y2='570'
            gradientUnits='userSpaceOnUse'
          >
            <stop stopColor='#a0ffed' stopOpacity='.6' />
            <stop offset='.6' stopColor='#d6fff6' stopOpacity='.38' />
            <stop offset='1' stopColor='#a0ffed' stopOpacity='0' />
          </linearGradient>
          <linearGradient
            id='ribbon-front'
            x1='1000'
            y1='370'
            x2='940'
            y2='650'
            gradientUnits='userSpaceOnUse'
          >
            <stop stopColor='#a0ffed' stopOpacity='.48' />
            <stop offset='1' stopColor='#a0ffed' stopOpacity='0' />
          </linearGradient>
          <linearGradient
            id='ribbon-edge'
            x1='1440'
            y1='170'
            x2='760'
            y2='590'
            gradientUnits='userSpaceOnUse'
          >
            <stop stopColor='#68ddc5' stopOpacity='.35' />
            <stop offset='1' stopColor='#a0ffed' stopOpacity='0' />
          </linearGradient>
        </defs>
        <path
          d='M1440 0C1280 70 1185 140 1135 270C1090 395 1110 510 960 590L1440 650Z'
          fill='url(#ribbon-fold)'
        />
        <path
          d='M1440 195C1230 240 1185 345 1065 422C937 507 734 525 565 536L970 650H1440Z'
          fill='url(#ribbon-fold)'
          stroke='url(#ribbon-edge)'
        />
        <path
          d='M0 636C168 582 264 461 400 464C614 465 966 655 1230 513C1340 453 1405 363 1440 315V650H0Z'
          fill='url(#ribbon-front)'
        />
        <path
          d='M400 464C614 465 966 655 1230 513C1340 453 1405 363 1440 315'
          stroke='white'
          strokeOpacity='.75'
        />
      </svg>
      <div
        className={`mx-auto grid w-[calc(100%-48px)] max-w-[1120px] items-center gap-[30px] min-[801px]:w-[calc(100%-96px)] min-[801px]:grid-cols-[1fr_1.1fr] min-[801px]:gap-11`}
      >
        <div className='min-w-0'>
          <h1
            className={`${wordmark.className} text-[clamp(6.25rem,25vw,10rem)] leading-[.98] font-bold tracking-tight min-[801px]:text-[clamp(6rem,16.5vw,12.5rem)]`}
          >
            {profile.name}
          </h1>
          <p className='mt-2.5 text-[clamp(1.2rem,4.8vw,1.9rem)] tracking-[-.045em] whitespace-nowrap min-[801px]:mt-3.5 min-[801px]:text-[clamp(1.25rem,2.9vw,2.3rem)]'>
            {profile.role}
          </p>
        </div>
        <div className='min-[801px]:border-l min-[801px]:border-border min-[801px]:pl-12'>
          <h2 className='max-w-[560px] text-[clamp(1.75rem,6.6vw,2.5rem)] leading-[1.08] font-[650] tracking-[-.04em] text-pretty min-[801px]:max-w-[490px] min-[801px]:text-[clamp(2rem,4.4vw,3.25rem)] min-[801px]:tracking-[-.045em] min-[801px]:text-balance'>
            {profile.headline}
          </h2>
          <p className='mt-4 max-w-[340px] text-base min-[801px]:mt-6 min-[801px]:max-w-none min-[801px]:text-[1.05rem]'>
            {profile.availability}
          </p>
          <div className='mt-5 flex flex-wrap items-center gap-[26px] min-[801px]:gap-[30px]'>
            <Button
              size='lg'
              asChild
              className='h-auto min-h-11 px-6 py-[9px] text-base font-semibold min-[801px]:px-[26px]'
            >
              <Link href='/contact'>Get in touch</Link>
            </Button>
            <a
              className='text-[1.05rem] text-foreground underline decoration-1 underline-offset-[7px] hover:decoration-2'
              href='/resume.pdf'
              target='_blank'
              rel='noopener noreferrer'
            >
              Resume
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
