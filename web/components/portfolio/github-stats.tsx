import { Suspense } from 'react'
import { io } from 'next/cache'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import * as linguist from 'linguist-languages'
import { LanguagesChart } from '@/components/portfolio/languages-chart'
import { cache } from '@/lib/cache'
import { CURRENT_USERNAME } from '@/lib/utils'

dayjs.extend(relativeTime)
const number = new Intl.NumberFormat('en')
const languageMetadata: Record<string, { name: string; color?: string }> =
  linguist

async function GithubStats() {
  const stats = await cache.github().catch(() => null)
  if (!stats?.data) {
    return (
      <p className='py-[30px] text-muted-foreground [&_a]:underline'>
        GitHub statistics are temporarily unavailable.{' '}
        <a href={`https://github.com/${CURRENT_USERNAME}`}>Visit GitHub</a>
      </p>
    )
  }

  const languages = stats.data.langs
    .filter(language => language.bytes > 0)
    .toSorted((a, b) => b.bytes - a.bytes)
    .map(language => ({
      ...language,
      color:
        languageMetadata[language.name]?.color ?? 'var(--muted-foreground)',
    }))
  await io()

  return (
    <>
      {languages.length > 0 ? (
        <LanguagesChart languages={languages} />
      ) : (
        <p className='py-[30px] text-muted-foreground [&_a]:underline'>
          No language usage recorded yet.
        </p>
      )}
      <div className='mt-7 flex flex-col items-start gap-[5px] border-t border-border pt-4 text-sm min-[801px]:flex-row min-[801px]:flex-wrap min-[801px]:items-center min-[801px]:gap-x-6 min-[801px]:gap-y-3 [&_strong]:font-semibold'>
        <p>
          <strong>{number.format(stats.data.lines.added)}</strong> lines added
        </p>
        <p className='min-[801px]:border-l min-[801px]:border-border min-[801px]:pl-6'>
          <strong>{number.format(stats.data.lines.removed)}</strong> lines
          removed
        </p>
        <p className='mt-2.5 text-muted-foreground min-[801px]:mt-0 min-[801px]:ml-auto'>
          GitHub · Updated{' '}
          <time dateTime={stats.updated_at}>
            {dayjs(stats.updated_at).fromNow()}
          </time>
        </p>
      </div>
    </>
  )
}

export function GithubStatsSection() {
  return (
    <section
      aria-labelledby='github-title'
      className={`mx-auto w-[calc(100%-48px)] max-w-[1120px] py-[26px] min-[801px]:w-[calc(100%-96px)] min-[801px]:pt-7 min-[801px]:pb-6`}
    >
      <h2
        id='github-title'
        className='text-[1.6rem] leading-[1.2] font-[650] tracking-[-.045em] min-[801px]:text-[clamp(1.5rem,2.8vw,2.25rem)]'
      >
        Languages in my repositories
      </h2>
      <p className='mt-[5px] text-sm text-muted-foreground'>
        Share of recorded code bytes
      </p>
      <Suspense
        fallback={
          <p className='py-[30px] text-muted-foreground [&_a]:underline'>
            Loading GitHub statistics…
          </p>
        }
      >
        <GithubStats />
      </Suspense>
    </section>
  )
}
