'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import { toast } from 'sonner'
import { useApp } from '@/app/tone/provider'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
} from '@/components/ui/empty'
import {
  MessageScrollerProvider,
  MessageScroller,
  MessageScrollerViewport,
  MessageScrollerContent,
  MessageScrollerItem,
  useMessageScroller,
} from '@/components/ui/message-scroller'
import type { Lyrics } from '@/lib/tone/lyrics'

export function ToneInsetContent({ children }: { children: ReactNode }) {
  const { state, setState } = useApp()
  const pathname = usePathname()
  useEffect(() => {
    setState(previous => ({ ...previous, lyricsOpen: false }))
  }, [pathname, setState])
  return (
    <>
      <div
        className={
          state.lyricsOpen
            ? 'hidden'
            : 'flex min-h-0 flex-1 flex-col overflow-y-auto'
        }
      >
        {children}
      </div>
      {state.lyricsOpen && (
        <MessageScrollerProvider
          autoScroll={false}
          defaultScrollPosition='start'
        >
          <LyricsView />
        </MessageScrollerProvider>
      )}
    </>
  )
}

function LyricsView() {
  const { state, setState } = useApp()
  const track = state.currentTrack
  const { scrollToMessage } = useMessageScroller()
  const lyrics = state.lyrics?.id === track?.id ? state.lyrics : null
  const scrolledLines = useRef<Lyrics['lines'] | null>(null)
  const duration =
    track?.duration
      .split(':')
      .reduce((seconds, part) => seconds * 60 + Number(part), 0) ?? 0
  useEffect(() => {
    if (!track) return
    const controller = new AbortController()
    setState(previous => ({
      ...previous,
      lyrics: {
        id: track.id,
        status: 'loading',
        following: true,
        lines: [],
        plain: null,
        instrumental: false,
      },
    }))
    void (async () => {
      try {
        const response = await fetch(
          `/api/tone/lyrics?${new URLSearchParams({ title: track.title, channel: track.channel, duration: String(Number.isFinite(duration) ? duration : 0) })}`,
          { signal: controller.signal }
        )
        const result = (await response.json()) as Lyrics & { error?: string }
        if (!response.ok)
          throw new Error(result.error || 'Couldn’t load lyrics.')
        if (!controller.signal.aborted)
          setState(previous =>
            previous.currentTrack?.id === track.id
              ? {
                  ...previous,
                  lyrics: {
                    ...result,
                    id: track.id,
                    status: 'ready',
                    following: true,
                  },
                }
              : previous
          )
      } catch (error) {
        if (controller.signal.aborted) return
        toast.error(
          error instanceof Error ? error.message : 'Couldn’t load lyrics.'
        )
        setState(previous =>
          previous.lyrics?.id === track.id
            ? { ...previous, lyrics: { ...previous.lyrics, status: 'error' } }
            : previous
        )
      }
    })()
    return () => controller.abort()
  }, [track?.id, track?.title, track?.channel, duration, setState])
  let active = -1
  lyrics?.lines.forEach((line, index) => {
    if (line.time <= state.playback.time) active = index
  })
  useEffect(() => {
    if (lyrics?.status !== 'ready' || !lyrics.following || !lyrics.lines.length)
      return
    scrollToMessage(String(Math.max(0, active)), {
      align: 'center',
      behavior:
        scrolledLines.current !== lyrics.lines ||
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? 'instant'
          : 'smooth',
    })
    scrolledLines.current = lyrics.lines
  }, [
    active,
    lyrics?.status,
    lyrics?.following,
    lyrics?.lines,
    scrollToMessage,
  ])
  const stopFollowing = () =>
    setState(previous =>
      previous.lyrics?.following
        ? { ...previous, lyrics: { ...previous.lyrics, following: false } }
        : previous
    )
  return (
    <section
      className='not-typeset flex min-h-0 flex-1 flex-col'
      aria-label='Lyrics'
    >
      <header className='flex shrink-0 items-center gap-3 p-4 md:p-6'>
        <h1 className='text-sm text-muted-foreground'>Lyrics</h1>
      </header>
      {!track ? (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>Nothing playing</EmptyTitle>
            <EmptyDescription>Play a track to see its lyrics.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      ) : !lyrics || lyrics.status === 'loading' ? (
        <div
          role='status'
          aria-label='Loading lyrics'
          className='flex flex-1 items-center justify-center'
        >
          <Spinner />
        </div>
      ) : lyrics.status === 'error' ? (
        <div className='flex flex-1 items-center justify-center'>
          <Button
            variant='outline'
            onClick={() =>
              setState(previous => ({ ...previous, lyricsOpen: false }))
            }
          >
            Back to music
          </Button>
        </div>
      ) : lyrics.lines.length ? (
        <>
          <MessageScroller className='flex-1'>
            <MessageScrollerViewport
              tabIndex={0}
              aria-label='Synced lyrics'
              className='min-h-0 flex-1 scroll-fade overflow-y-auto overscroll-contain px-4 md:px-8'
              onWheel={stopFollowing}
              onTouchMove={stopFollowing}
              onKeyDown={event => {
                if (
                  [
                    'ArrowUp',
                    'ArrowDown',
                    'PageUp',
                    'PageDown',
                    'Home',
                    'End',
                    ' ',
                  ].includes(event.key)
                )
                  stopFollowing()
              }}
            >
              <MessageScrollerContent
                role='list'
                aria-live='off'
                className='mx-auto max-w-4xl gap-3 py-[25vh]'
              >
                {lyrics.lines.map((line, index) => (
                  <MessageScrollerItem
                    key={`${line.time}:${index}`}
                    messageId={String(index)}
                    className='[content-visibility:visible]'
                  >
                    <button
                      aria-current={active === index ? 'true' : undefined}
                      disabled={!state.player || !line.text}
                      className={`group relative block min-h-12 w-full rounded-lg px-4 py-2 text-center text-2xl leading-snug font-semibold break-words transition-colors outline-none hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring md:text-4xl ${active === index ? 'text-foreground' : 'text-muted-foreground'}`}
                      onClick={() => {
                        state.player?.seekTo(line.time, true)
                        setState(previous => ({
                          ...previous,
                          playback: { ...previous.playback, time: line.time },
                          lyrics: previous.lyrics
                            ? { ...previous.lyrics, following: true }
                            : null,
                        }))
                      }}
                    >
                      {line.text || '♪'}
                    </button>
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
          </MessageScroller>
          <div className='flex h-12 shrink-0 items-center justify-center'>
            {lyrics.following ? (
              <p className='text-xs text-muted-foreground'>
                Tap a line to seek
              </p>
            ) : (
              <Button
                variant='secondary'
                onClick={() =>
                  setState(previous =>
                    previous.lyrics
                      ? {
                          ...previous,
                          lyrics: { ...previous.lyrics, following: true },
                        }
                      : previous
                  )
                }
              >
                Sync
              </Button>
            )}
          </div>
        </>
      ) : lyrics.plain ? (
        <div className='min-h-0 flex-1 scroll-fade overflow-y-auto px-6 pb-8'>
          <p className='mb-6 text-center text-xs text-muted-foreground'>
            Timing unavailable
          </p>
          <p className='mx-auto max-w-3xl text-center text-2xl leading-loose font-semibold whitespace-pre-line md:text-3xl'>
            {lyrics.plain}
          </p>
        </div>
      ) : (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>
              {lyrics.instrumental ? 'Instrumental' : 'No lyrics found'}
            </EmptyTitle>
            <EmptyDescription>
              {lyrics.instrumental
                ? 'This track has no lyrics.'
                : 'Lyrics aren’t available for this track yet.'}
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
      {lyrics?.status === 'ready' &&
        (lyrics.lines.length > 0 || lyrics.plain) && (
          <a
            href='https://lrclib.net'
            target='_blank'
            rel='noreferrer'
            className='shrink-0 pb-3 text-center text-xs text-muted-foreground hover:underline'
          >
            Lyrics from LRCLIB
          </a>
        )}
    </section>
  )
}
