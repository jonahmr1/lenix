'use client'

import { useHotkeys } from 'react-hotkeys-hook'
import { useApp } from '@/app/tone/provider'
import { Button } from '@/components/ui/button'
import { useSidebar } from '@/components/ui/sidebar'
import {
  Drawer,
  DrawerTrigger,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
} from '@/components/ui/drawer'
import {
  LockSimpleIcon,
  MusicNotesIcon,
  ArticleIcon,
  XIcon,
  DotsThreeOutlineIcon,
} from '@phosphor-icons/react'
import { PlayButton, PlayerControls } from './player-controls'
import { VolumeControls, Timeline } from './player-sliders'
import { TrackMenu } from './track-menu'
import { PocketMode } from './pocket-mode'
export function Player() {
  const { state, setState } = useApp()
  const { isMobile } = useSidebar()
  const track = state.currentTrack
  const pocketActive = state.pocketMode !== null
  const toggleLyrics = () =>
    setState(previous => ({
      ...previous,
      lyricsOpen: !previous.lyricsOpen,
      lyricsAutoOpen: !previous.lyricsOpen,
      lyricsNotifyOnFailure: !previous.lyricsOpen,
      playerExpanded: false,
    }))

  useHotkeys(
    'shift+l',
    toggleLyrics,
    {
      enabled: !!track && !pocketActive,
      preventDefault: true,
      useKey: true,
      ignoreEventWhen: event => event.repeat,
    },
    [setState]
  )

  const trackMenuButton = track && (
    <TrackMenu track={track} playlistId={state.queuePlaylistId} dropdown>
      <Button
        variant='ghost'
        size='icon-sm'
        className='shrink-0'
        aria-label='Track options'
      >
        <DotsThreeOutlineIcon weight='bold' />
      </Button>
    </TrackMenu>
  )

  const lyricsButton = (
    <Button
      variant={state.lyricsOpen ? 'secondary' : 'ghost'}
      size='icon'
      aria-label='Lyrics'
      aria-keyshortcuts='Shift+l'
      title='Lyrics (Shift+L)'
      aria-pressed={state.lyricsOpen}
      disabled={!track}
      onClick={toggleLyrics}
    >
      <ArticleIcon />
    </Button>
  )

  return (
    <Drawer
      dismissible={!pocketActive}
      open={state.playerExpanded}
      onOpenChange={playerExpanded =>
        !pocketActive &&
        setState(previous => ({
          ...previous,
          playerExpanded,
          ...(playerExpanded && {
            lyricsOpen: false,
            lyricsAutoOpen: false,
            lyricsNotifyOnFailure: false,
          }),
        }))
      }
    >
      {isMobile ? (
        <footer
          aria-label='Player'
          className='shrink-0 space-y-2 bg-sidebar px-3 pt-2 pb-[calc(2rem+env(safe-area-inset-bottom))]'
        >
          <div className='flex items-center gap-3'>
            {track && (
              <img
                src={`https://i.ytimg.com/vi/${track.id}/mqdefault.jpg`}
                alt=''
                width={40}
                height={40}
                className='size-10 shrink-0 rounded-md object-cover'
              />
            )}
            <DrawerTrigger asChild>
              <button
                className='min-w-0 flex-1 text-left select-text'
                aria-label='Expand player'
              >
                <span className='block truncate text-sm font-medium'>
                  {track?.title ?? 'Nothing playing'}
                </span>
                {track && (
                  <span className='block truncate text-xs text-muted-foreground'>
                    {track.channel}
                  </span>
                )}
              </button>
            </DrawerTrigger>
            {trackMenuButton}
            {lyricsButton}
            <PlayButton />
          </div>
          <Timeline />
        </footer>
      ) : (
        <footer
          aria-label='Player'
          className='flex h-15 shrink-0 items-center gap-3 bg-sidebar px-2'
        >
          <div className='hidden min-w-0 flex-1 items-center gap-3 sm:flex'>
            {track && (
              <img
                src={`https://i.ytimg.com/vi/${track.id}/mqdefault.jpg`}
                alt=''
                width={48}
                height={48}
                className='size-10 shrink-0 rounded-md object-cover'
              />
            )}
            <div className='min-w-0 select-text *:text-foreground'>
              <p className='truncate text-sm font-medium'>
                {track?.title ?? 'Nothing playing'}
              </p>
              {track && (
                <p className='truncate text-xs text-muted-foreground!'>
                  {track.channel}
                </p>
              )}
            </div>
            {trackMenuButton}
          </div>
          <div className='flex w-3/8 min-w-0 shrink-0 flex-col gap-2'>
            <PlayerControls />
            <Timeline className='w-full' />
          </div>
          <div className='flex min-w-0 flex-1 items-center justify-end gap-3'>
            {lyricsButton}
            <VolumeControls />
          </div>
        </footer>
      )}
      <DrawerContent className='mt-0! h-dvh! max-h-dvh! overflow-hidden p-0 before:inset-0 before:rounded-none before:border-0'>
        {pocketActive ? (
          <PocketMode />
        ) : (
          <>
            <Button
              variant='ghost'
              size='icon-sm'
              className='absolute top-4 left-4'
              aria-label='Pocket mode'
              onClick={() =>
                setState(previous => ({ ...previous, pocketMode: 'locked' }))
              }
            >
              <LockSimpleIcon />
            </Button>
            <DrawerClose asChild>
              <Button
                variant='ghost'
                size='icon-sm'
                className='absolute top-4 right-4'
                aria-label='Collapse player'
              >
                <XIcon />
              </Button>
            </DrawerClose>
            <DrawerHeader>
              <DrawerTitle>Now playing</DrawerTitle>
              <DrawerDescription className='sr-only'>
                Track details and playback controls.
              </DrawerDescription>
            </DrawerHeader>
            <div className='flex min-h-0 flex-1 flex-col justify-center-safe gap-6 overflow-y-auto px-6 pb-8 landscape:grid landscape:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] landscape:content-center landscape:items-center landscape:gap-x-6 landscape:gap-y-2 landscape:pb-3 landscape:[&>:first-child]:row-span-4 landscape:[&>:first-child]:w-[min(100%,52dvh)] landscape:[&>:first-child]:max-w-none landscape:[&>:first-child]:justify-self-center'>
              {track ? (
                <img
                  src={`https://i.ytimg.com/vi/${track.id}/mqdefault.jpg`}
                  alt=''
                  width={320}
                  height={320}
                  className='aspect-square w-full max-w-[min(100%,38dvh)] shrink-0 self-center rounded-xl object-cover'
                />
              ) : (
                <div className='flex aspect-square w-full max-w-[min(100%,38dvh)] shrink-0 items-center justify-center self-center rounded-xl bg-muted'>
                  <MusicNotesIcon
                    className='size-16 text-muted-foreground'
                    aria-hidden='true'
                  />
                </div>
              )}
              <div className='flex items-start gap-3'>
                <div className='min-w-0 flex-1 select-text' data-vaul-no-drag>
                  <p className='text-xl font-semibold wrap-break-word text-foreground'>
                    {track?.title ?? 'Nothing playing'}
                  </p>
                  <p className='mt-1 text-sm text-muted-foreground'>
                    {track?.channel ??
                      'Choose a track or playlist to start listening.'}
                  </p>
                </div>
                {trackMenuButton}
                {lyricsButton}
              </div>
              <Timeline />
              <PlayerControls />
              <VolumeControls />
            </div>
          </>
        )}
      </DrawerContent>
    </Drawer>
  )
}
