import Image from 'next/image'
import welcome from '@/app/assets/tonelix-welcome.png'
import { AuthControls } from './auth-controls'

const features = [
  {
    name: 'Auto-fit',
    heading: 'Give every track a home.',
    description:
      'Auto-fit picks a suitable playlist, or creates one when none fits.',
    alt: 'Auto-fit adds Let It Happen by Tame Impala to Psychedelic.',
    crop: { x: 510, y: 128, width: 578, height: 252 },
  },
  {
    name: 'Priority tiers',
    heading: 'Hear your favorites more.',
    description:
      'Higher-priority tiers play earlier and more often in the playlist cycle.',
    alt: 'Let It Happen is in Tier 1; Borderline is in Tier 2.',
    crop: { x: 901, y: 443, width: 585, height: 231 },
  },
  {
    name: 'Spotify import',
    heading: 'Bring your playlists along.',
    description:
      'Import a public Spotify playlist. Tonelix finds the tracks on YouTube.',
    alt: 'Import from Spotify: read the playlist, find tracks on YouTube, and save Tame Impala mix with three tracks.',
    crop: { x: 510, y: 728, width: 520, height: 252 },
  },
]

export function SignIn({ initialMessage }: { initialMessage: string | null }) {
  return (
    <main className='not-typeset dark h-screen max-h-screen overflow-y-auto bg-[#0c0c0c] text-foreground'>
      <div className='@container mx-auto w-full max-w-[min(1536px,calc((100vh_-_4.5rem)*1.61))] px-5 sm:px-8'>
        <header className='flex min-h-18 items-center justify-between gap-3 border-b border-white/40'>
          <p className='font-heading text-2xl font-semibold'>Tonelix</p>
          <AuthControls
            account={null}
            initialMessage={initialMessage}
            compact
          />
        </header>
        <div className='grid gap-8 py-6 @min-[800px]:grid-cols-[1fr_2.2fr]'>
          <section aria-labelledby='welcome-heading' className='pt-3'>
            <p className='text-[10px] tracking-[0.15em] uppercase'>
              YouTube music, with less friction
            </p>
            <h1
              id='welcome-heading'
              className='my-5 font-heading text-[clamp(28px,3.4cqw,52px)] leading-tight font-medium tracking-tight'
            >
              Less organizing.
              <br />
              More listening.
            </h1>
            <p className='text-[clamp(16px,1.6cqw,24px)] leading-relaxed text-neutral-300'>
              A YouTube music player that helps sort your library and gives your
              favorites more play.
            </p>
          </section>
          <div>
            {features.map(
              ({ name, heading, description, alt, crop }, index) => (
                <figure
                  key={name}
                  className='grid items-center gap-5 border-b border-white/30 py-5 first:pt-0 last:border-0 last:pb-0 @min-[600px]:grid-cols-2'
                >
                  <div
                    className={`relative overflow-hidden ${index === 1 ? '@min-[600px]:col-start-2 @min-[600px]:row-start-1' : ''}`}
                    style={{ aspectRatio: `${crop.width} / ${crop.height}` }}
                  >
                    <Image
                      src={welcome}
                      alt={alt}
                      preload={index === 0}
                      sizes='1536px'
                      className='absolute h-auto max-w-none'
                      style={{
                        width: `${(1536 / crop.width) * 100}%`,
                        left: `${(-crop.x / crop.width) * 100}%`,
                        top: `${(-crop.y / crop.height) * 100}%`,
                      }}
                    />
                  </div>
                  <figcaption
                    className={
                      index === 1
                        ? '@min-[600px]:col-start-1 @min-[600px]:row-start-1'
                        : ''
                    }
                  >
                    <p className='text-[10px] tracking-[0.15em] uppercase'>
                      {String(index + 1).padStart(2, '0')}{' '}
                      <span className='mx-3 text-neutral-500'>|</span> {name}
                    </p>
                    <h2 className='mt-4 mb-2 font-heading text-[clamp(20px,1.9cqw,29px)] leading-tight font-medium tracking-tight'>
                      {heading}
                    </h2>
                    <p className='text-[clamp(16px,1.4cqw,21px)] leading-relaxed text-neutral-300'>
                      {description}
                    </p>
                  </figcaption>
                </figure>
              )
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
