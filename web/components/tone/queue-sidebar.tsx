'use client'

import { advancePriorityQueue, normalizeTiers } from '@/lib/tone/priority-queue'
import { saveHistory } from '@/lib/tone/history-actions'
import { useApp } from '@/app/tone/provider'
import { useRef } from 'react'
import YouTube from 'react-youtube'
import { toast } from 'sonner'
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
} from '@/components/ui/empty'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar'
import { TrackMenu } from './track-menu'
import ScrollFade from '../scroll-fade'

export function QueueSidebar() {
  const { state, setState } = useApp()
  const { isMobile } = useSidebar()
  const track = state.currentTrack
  const restoredTrack = useRef(track)
  const failedTracks = useRef(new Set<string>())
  const tiers = normalizeTiers(
    state.queue.map(track => track.id),
    Object.fromEntries(
      state.queue.map(track => [
        track.id,
        state.trackTiers[`${state.queuePlaylistId}:${track.id}`] ?? 1,
      ])
    )
  )
  const showTiers = new Set(Object.values(tiers)).size > 1
  const upcomingTracks = state.queue
    .slice(state.queueIndex + 1)
    .concat(state.repeatQueue ? state.nextQueue : [])
    .filter(
      (track, index, tracks) =>
        tracks.findIndex(item => item.id === track.id) === index
    )
  const video = (
    <div
      inert
      aria-hidden
      className='pointer-events-none fixed top-0 left-0 -z-10 h-50 w-80 opacity-0'
    >
      <YouTube
        title={track ? `Playing ${track.title}` : 'YouTube player'}
        className='h-full w-full'
        iframeClassName='pointer-events-none block'
        opts={{
          width: '100%',
          height: '200',
          playerVars: {
            autoplay: 0,
            playsinline: 1,
            controls: 0,
            disablekb: 1,
          },
        }}
        onReady={async event => {
          if (track && track.id === restoredTrack.current?.id)
            event.target.cueVideoById({
              videoId: track.id,
              startSeconds: state.playback.time,
            })
          else if (track) event.target.loadVideoById(track.id)
          await event.target.setVolume(state.playback.volume)
          await (state.playback.muted
            ? event.target.mute()
            : event.target.unMute())
          await event.target.setPlaybackRate(state.playback.rate)
          setState(previous => ({ ...previous, player: event.target }))
          const iframe = await event.target.getIframe()
          iframe.tabIndex = -1
        }}
        onStateChange={event => {
          if (event.data === 1) failedTracks.current.clear()
          if (
            event.data === 1 &&
            track &&
            state.pendingSearchPlay === track.id
          ) {
            setState(previous => ({ ...previous, pendingSearchPlay: null }))
            void saveHistory({ kind: 'track', track })
              .then(result => {
                if ('error' in result) {
                  toast.error(result.error)
                  return
                }
                setState(previous => ({
                  ...previous,
                  history: [
                    result.entry,
                    ...(previous.history ?? []).filter(
                      entry =>
                        !(entry.kind === 'track' && entry.key === track.id)
                    ),
                  ],
                }))
              })
              .catch(() => {
                toast.error('Couldn’t save your listening history.')
              })
          }
          setState(previous => ({
            ...previous,
            playback: { ...previous.playback, playing: event.data === 1 },
          }))
        }}
        onEnd={event => {
          if (!track) return
          if (state.repeatTrack) {
            event.target.loadVideoById(track.id)
            return
          }
          const next = advancePriorityQueue(state)
          if (!next) return
          event.target.loadVideoById(next.currentTrack.id)
          setState(previous => ({ ...previous, ...next }))
        }}
        onError={event => {
          if (!track) return
          failedTracks.current.add(track.id)
          const next = advancePriorityQueue(state, failedTracks.current)
          toast.error(
            next
              ? 'YouTube couldn’t play this track. Skipping to the next track.'
              : 'YouTube couldn’t play this track. No playable tracks remain in the queue.'
          )
          if (next) {
            event.target.loadVideoById(next.currentTrack.id)
            setState(previous => ({ ...previous, ...next }))
          } else {
            event.target.stopVideo()
            setState(previous => ({
              ...previous,
              pendingSearchPlay: null,
              playback: { ...previous.playback, playing: false },
            }))
            failedTracks.current.clear()
          }
        }}
      />
    </div>
  )
  const queueHeader = (
    <SidebarHeader className='flex-row items-center justify-between'>
      Queue
    </SidebarHeader>
  )
  const queue = (
    <SidebarContent>
      {track && (
        <div className='py-2 pr-2'>
          <p className='mb-2 text-xs font-medium'>Now playing</p>
          <TrackMenu track={track} playlistId={state.queuePlaylistId}>
            <div className='flex items-center gap-2 rounded-md bg-sidebar-accent p-2 text-xs'>
              <img
                src={`https://i.ytimg.com/vi/${track.id}/mqdefault.jpg`}
                alt=''
                width={28}
                height={28}
                className='size-7 shrink-0 rounded-md object-cover'
              />
              <div className='min-w-0'>
                <p className='truncate text-foreground' title={track.title}>
                  {track.title}
                </p>
                <p className='truncate text-[11px]' title={track.channel}>
                  {track.channel}
                </p>
              </div>
            </div>
          </TrackMenu>
        </div>
      )}
      {upcomingTracks.length > 0 && (
        <p className='text-xs font-medium'>Up next</p>
      )}
      {upcomingTracks.length === 0 && (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>No tracks queued</EmptyTitle>
            <EmptyDescription>
              Play a playlist to start a queue.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
      <ol
        aria-label='Queued tracks'
        className='list-none space-y-1 px-0 py-2 pr-2'
      >
        {upcomingTracks.map((track, index) => (
          <TrackMenu
            key={`${index}:${track.id}`}
            track={track}
            playlistId={state.queuePlaylistId}
          >
            <li className='text-xs'>
              {showTiers &&
                (index === 0 ||
                  tiers[upcomingTracks[index - 1].id] !== tiers[track.id]) && (
                  <p className='border-b py-2 font-medium text-muted-foreground'>
                    Tier {tiers[track.id]}
                  </p>
                )}
              <div className='flex items-center gap-2 py-1'>
                <img
                  src={`https://i.ytimg.com/vi/${track.id}/mqdefault.jpg`}
                  alt=''
                  width={28}
                  height={28}
                  className='size-7 shrink-0 rounded-md object-cover'
                />
                <div className='min-w-0'>
                  <p className='truncate text-foreground' title={track.title}>
                    {track.title}
                  </p>
                  <p
                    className='truncate text-[11px] text-muted-foreground'
                    title={track.channel}
                  >
                    {track.channel}
                  </p>
                </div>
              </div>
            </li>
          </TrackMenu>
        ))}
      </ol>
    </SidebarContent>
  )

  return (
    <>
      {isMobile ? (
        <Sheet
          open={state.queueMobileOpen}
          onOpenChange={queueMobileOpen =>
            setState(previous => ({ ...previous, queueMobileOpen }))
          }
        >
          <SheetContent
            side='right'
            className='w-72 bg-sidebar p-2 [&>button]:hidden'
          >
            <SheetHeader className='sr-only'>
              <SheetTitle>Queue</SheetTitle>
              <SheetDescription>Upcoming tracks.</SheetDescription>
            </SheetHeader>
            {queueHeader}
            {queue}
          </SheetContent>
        </Sheet>
      ) : (
        <div
          className='group peer hidden md:block'
          data-side='right'
          data-variant='inset'
          data-state={state.queueOpen ? 'expanded' : 'collapsed'}
          data-collapsible={state.queueOpen ? '' : 'offcanvas'}
        >
          <div className='w-(--sidebar-width) transition-[width] duration-200 ease-linear group-data-[collapsible=offcanvas]:w-0' />
          <Sidebar
            collapsible='none'
            side='right'
            aria-label='Queue'
            className='fixed inset-y-0 right-0 z-10 h-[calc(100dvh-3.75rem)] p-2 transition-[right] duration-200 ease-linear group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]'
          >
            {queueHeader}
            {upcomingTracks.length > 0 ? (
              <ScrollFade className='m-0'>{queue}</ScrollFade>
            ) : (
              queue
            )}
            <SidebarRail
              onClick={() =>
                setState(previous => ({
                  ...previous,
                  queueOpen: !previous.queueOpen,
                }))
              }
              aria-label='Toggle queue'
              title='Toggle queue (Ctrl+M)'
              aria-keyshortcuts='Control+m'
              className='group-data-[side=right]:-left-2 after:inset-y-2 after:w-2 after:-translate-x-full after:rounded-r-xl after:border-y-2 after:border-r-2 after:border-transparent group-data-[collapsible=offcanvas]:after:start-0 hover:after:border-sidebar-border hover:after:bg-transparent'
            />
          </Sidebar>
        </div>
      )}
      {video}
    </>
  )
}
