'use client'

import { useEffect, useRef } from 'react'
import { toast } from 'sonner'
import { useApp } from '@/app/tone/provider'
import { Spinner } from '@/components/ui/spinner'
import { Button } from '@/components/ui/button'
import { ArrowLeftIcon } from '@phosphor-icons/react'
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
} from '@/components/ui/empty'
import { SearchHistory } from './search-history'
import { TrackTable } from './track-table'
import { searchTracks } from '@/lib/tone/search-actions'
import { TrackMenu } from './track-menu'

export function SearchResults() {
  const { state, setState } = useApp()
  const loadMoreTarget = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const target = loadMoreTarget.current
    const token = state.searchNextPageToken
    const query = state.searchActiveQuery
    if (!target || !token || state.searchLoading || state.searchMoreLoading)
      return
    let requested = false
    const observer = new IntersectionObserver(
      async entries => {
        if (requested || !entries.some(entry => entry.isIntersecting)) return
        requested = true
        observer.disconnect()
        setState(previous => ({ ...previous, searchMoreLoading: true }))
        try {
          const result = await searchTracks(query, token)
          if ('error' in result) throw new Error(result.error)
          setState(previous => {
            if (
              previous.searchActiveQuery !== query ||
              previous.searchNextPageToken !== token
            )
              return previous
            const tracks = new Map(
              (previous.searchResults ?? []).map(track => [track.id, track])
            )
            result.tracks.forEach(track => tracks.set(track.id, track))
            return {
              ...previous,
              searchResults: [...tracks.values()],
              searchNextPageToken:
                result.nextPageToken === token ? null : result.nextPageToken,
            }
          })
        } catch (error) {
          setState(previous => ({ ...previous, searchNextPageToken: null }))
          toast.error(
            error instanceof Error
              ? error.message
              : 'Couldn’t load more tracks. Please try again.',
            {
              action: {
                label: 'Retry',
                onClick: () =>
                  setState(previous =>
                    previous.searchActiveQuery === query
                      ? { ...previous, searchNextPageToken: token }
                      : previous
                  ),
              },
            }
          )
        } finally {
          setState(previous => ({ ...previous, searchMoreLoading: false }))
        }
      },
      { rootMargin: '300px' }
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [
    state.searchNextPageToken,
    state.searchActiveQuery,
    state.searchLoading,
    state.searchMoreLoading,
    setState,
  ])
  return (
    <>
      {state.searchResults !== null && !state.searchLoading && (
        <div className='flex items-center gap-2'>
          <Button
            variant='ghost'
            size='icon'
            aria-label='Back to history'
            onClick={() =>
              setState(previous => ({
                ...previous,
                searchQuery: '',
                searchActiveQuery: '',
                searchResults: null,
                searchNextPageToken: null,
              }))
            }
          >
            <ArrowLeftIcon />
          </Button>
          <h1 className='min-w-0 text-2xl font-semibold break-words md:text-3xl'>
            Results for “{state.searchActiveQuery}”
          </h1>
        </div>
      )}
      {state.searchLoading ? (
        <div
          role='status'
          className='flex flex-1 items-center justify-center gap-2 text-sm text-muted-foreground'
        >
          <Spinner />
          Searching YouTube…
        </div>
      ) : state.searchResults?.length ? (
        <TrackTable
          tracks={state.searchResults}
          recordSearchPlay
          renderMenu={(track, row) => (
            <TrackMenu track={track}>{row}</TrackMenu>
          )}
        />
      ) : state.searchResults === null ? (
        <SearchHistory />
      ) : (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No results found</EmptyTitle>
            <EmptyDescription>Try another song or artist.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
      {state.searchNextPageToken && !state.searchLoading && (
        <div
          ref={loadMoreTarget}
          className='flex min-h-10 justify-center'
          role='status'
          aria-label={
            state.searchMoreLoading ? 'Loading more tracks' : undefined
          }
        >
          {state.searchMoreLoading && <Spinner />}
        </div>
      )}
    </>
  )
}
