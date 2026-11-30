import { Suspense } from 'react'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import * as linguist from 'linguist-languages'
import { LanguagesChart } from '@/components/portfolio/languages-chart'
import { get } from '@/lib/data'
import { CURRENT_USERNAME } from '@/lib/utils'

dayjs.extend(relativeTime)
const number = new Intl.NumberFormat('en')
const languageMetadata: Record<string, { name: string; color?: string }> =
  linguist

async function GithubStats() {
  const stats = await (await get()).stats().catch(() => null)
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

  return (
    <>
      {languages.length > 0 ? (
        <LanguagesChart languages={languages} />
      ) : (
        <p className='py-[30px] text-muted-foreground [&_a]:underline'>
          No language usage recorded yet.
        </p>
      )}
      <div className='mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-sm text-muted-foreground'>
        <p>
          <span className='font-medium text-foreground'>
            {number.format(stats.data.lines.added)}
          </span>{' '}
          lines added
        </p>
        <p>
          <span className='font-medium text-foreground'>
            {number.format(stats.data.lines.removed)}
          </span>{' '}
          lines removed
        </p>
        <p className='min-[801px]:ml-auto'>
          <a
            className='underline underline-offset-4 hover:text-foreground'
            href={`https://github.com/${CURRENT_USERNAME}`}
          >
            GitHub
          </a>{' '}
          · Updated{' '}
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
