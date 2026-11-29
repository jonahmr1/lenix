'use client'

import { useEffect, useRef } from 'react'
import YouTube from 'react-youtube'
import { toast } from 'sonner'
import { useApp } from '@/app/tone/provider'
import { advancePriorityQueue } from '@/lib/tone/priority-queue'
import { saveHistory } from '@/lib/tone/history-actions'

export function YouTubePlayer() {
  const { state, setState } = useApp()
  const { currentTrack: track, player } = state
  const restoredTrack = useRef(track)
  const failedTracks = useRef(new Set<string>())
  useEffect(() => {
    if (!player) return
    let cancelled = false
    const timer = window.setInterval(async () => {
      try {
        const [time, duration, volume, muted, rate, rates, playerState] =
          await Promise.all([
            player.getCurrentTime(),
            player.getDuration(),
            player.getVolume(),
            player.isMuted(),
            player.getPlaybackRate(),
            player.getAvailablePlaybackRates(),
            player.getPlayerState(),
          ])
        if (!cancelled)
          setState(previous => ({
            ...previous,
            playback: {
              ...previous.playback,
              time:
                playerState === 5 || playerState === -1
                  ? previous.playback.time
                  : (time ?? previous.playback.time),
              duration: duration || previous.playback.duration,
              volume: volume ?? previous.playback.volume,
              muted: muted ?? previous.playback.muted,
              rate: rate || previous.playback.rate,
              rates: rates?.length ? [...rates] : previous.playback.rates,
            },
          }))
      } catch {}
    }, 500)
    return () => {
      cancelled = true
      window.clearInterval(timer)
    }
  }, [player, setState])

  return (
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
        onReady={event => {
          if (track && track.id === restoredTrack.current?.id)
            event.target.cueVideoById({
              videoId: track.id,
              startSeconds: state.playback.time,
            })
          else if (track) event.target.loadVideoById(track.id)
          event.target.setVolume(state.playback.volume)
          if (state.playback.muted) event.target.mute()
          else event.target.unMute()
          event.target.setPlaybackRate(state.playback.rate)
          setState(previous => ({ ...previous, player: event.target }))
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
}
