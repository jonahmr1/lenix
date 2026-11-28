'use client'

import { useApp } from '@/app/tone/provider'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { TrackTable } from './track-table'
import { TrackMenu } from './track-menu'

export function SearchHistory() {
  const { state } = useApp()
  if (state.history === null)
    return (
      <div
        className='flex flex-1 items-center justify-center'
        role='status'
        aria-label='Loading history'
      >
        <Spinner />
      </div>
    )
  const history = state.history.filter(
    entry => Date.parse(entry.expires_at) > Date.now()
  )
  const searches = history.filter(entry => entry.kind === 'search')
  const tracks = history
    .filter(entry => entry.kind === 'track')
    .map(entry => entry.value)
  return (
    <>
      <section className='space-y-3' aria-labelledby='recent-searches'>
        <h2 id='recent-searches' className='text-xl font-semibold'>
          Recent searches
        </h2>
        {searches.length ? (
          <div className='flex flex-wrap gap-2'>
            {searches.map(entry => (
              <Button
                key={entry.key}
                type='submit'
                form='tone-search'
                name='query'
                value={entry.value}
                variant='outline'
                disabled={state.searchLoading || state.searchMoreLoading}
                className='h-auto max-w-full break-words whitespace-normal'
              >
                {entry.value}
              </Button>
            ))}
          </div>
        ) : (
          <p className='text-sm text-muted-foreground'>No recent searches.</p>
        )}
      </section>
      <section className='space-y-3' aria-labelledby='previously-played'>
        <h2 id='previously-played' className='text-xl font-semibold'>
          Previously played
        </h2>
        {tracks.length ? (
          <TrackTable
            tracks={tracks}
            renderMenu={(track, row) => (
              <TrackMenu track={track}>{row}</TrackMenu>
            )}
          />
        ) : (
          <p className='text-sm text-muted-foreground'>
            No recently played tracks.
          </p>
        )}
      </section>
    </>
  )
}
