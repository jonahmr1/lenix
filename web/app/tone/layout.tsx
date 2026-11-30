import type { Metadata } from 'next'
import { getTrackDetails } from '@/lib/tone/track-details'
import type { ReactNode } from 'react'
import { cookies, headers } from 'next/headers'
import { toneBasePath, toneOrigin } from '@/lib/tone/routing'
import { SignIn } from '@/components/tone/sign-in'
import { createClient } from '@/supabase/server'
import { AppProvider } from './provider'
import { AppHeader } from '@/components/tone/app-header'
import { PlaylistsSidebar } from '@/components/tone/playlists-sidebar'
import { PlaylistActionDialog } from '@/components/tone/playlist-action-dialog'
import { QueueSidebar } from '@/components/tone/queue-sidebar'
import { ToneInsetContent } from '@/components/tone/lyrics-view'
import { YouTubePlayer } from '@/components/tone/youtube-player'
import { Player } from '@/components/tone/player'
import { SidebarInset } from '@/components/ui/sidebar'

export const metadata: Metadata = {
  title: 'Tonelix — Music App',
  description:
    'A YouTube music player that helps sort your library and gives your favorites more play.',
  metadataBase: new URL(toneOrigin),
  alternates: { canonical: toneOrigin },
  openGraph: {
    title: 'Tonelix — Music App',
    description: 'Listen to music and organize your playlists with AI.',
    url: toneOrigin,
    siteName: 'Tonelix',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tonelix — Music App',
    description: 'Listen to music and organize your playlists with AI.',
  },
  manifest: '/tone/manifest.webmanifest',
  appleWebApp: { capable: true, title: 'Tonelix' },
  icons: { apple: '/icon.png' },
}

export default async function ToneLayout({
  children,
}: {
  children: ReactNode
}) {
  const supabase = createClient(await cookies())
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return <SignIn />

  const { data: playlists, error } = await supabase
    .from('playlists')
    .select('id, name:label, tracks, track_tiers')
    .eq('user_id', user.id)
    .order('last_played_at', { ascending: false, nullsFirst: false })
    .order('created_at')

  if (error)
    throw new Error(
      'Couldn’t load your playlists. Please refresh to try again.'
    )

  const { data: savedImport, error: importError } = await supabase
    .from('spotify_imports')
    .select('playlist_url')
    .eq('user_id', user.id)
    .maybeSingle()
  if (importError)
    throw new Error(
      'Couldn’t load saved import progress. Please refresh to try again.'
    )
  const { data: playerSession, error: sessionError } = await supabase
    .from('player')
    .select('*')
    .eq('id', user.id)
    .maybeSingle()
  let cloudSession = playerSession?.session ?? null
  if (!cloudSession && playerSession?.video_id) {
    const [currentTrack] = await getTrackDetails([playerSession.video_id])
    cloudSession = {
      currentTrack: { ...currentTrack },
      time: playerSession.time,
      duration: 0,
      queue: [],
      nextQueue: [],
      queueIndex: -1,
      queuePlaylistId: null,
      repeatTrack: false,
      repeatQueue: false,
    }
  }
  const trackTiers = Object.fromEntries(
    (playlists ?? []).flatMap(playlist =>
      Object.entries(playlist.track_tiers as Record<string, number>).map(
        ([id, tier]) => [`${playlist.id}:${id}`, tier]
      )
    )
  )
  return (
    <AppProvider
      key={user.id}
      basePath={toneBasePath((await headers()).get('host'))}
      userId={user.id}
      cloudSession={sessionError ? undefined : cloudSession}
      playlists={playlists ?? []}
      trackTiers={trackTiers}
      spotifyPlaylistUrl={savedImport?.playlist_url ?? ''}
    >
      <div className='flex min-h-0 flex-1'>
        <PlaylistsSidebar
          account={{
            name: user.user_metadata.full_name || user.email || 'Account',
            email: user.email ?? '',
            avatar: user.user_metadata.avatar_url,
          }}
        />
        <PlaylistActionDialog />
        <SidebarInset className='mx-0 min-h-0 min-w-0 overflow-hidden'>
          <AppHeader />
          <ToneInsetContent>{children}</ToneInsetContent>
        </SidebarInset>
        <QueueSidebar />
      </div>
      <YouTubePlayer />
      <Player />
    </AppProvider>
  )
}
