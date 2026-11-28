import { cookies } from 'next/headers'
import { Client, RequestError } from 'lrclib-api'
import { z } from 'zod'
import { createClient } from '@/supabase/server'
import {
  lyricsRecordsSchema,
  lyricsSignature,
  selectLyrics,
} from '@/lib/tone/lyrics'

const lyricsClient = new Client({
  clientName: 'Tonelix/1.0 (https://www.lenix.dev/tone)',
})

export async function GET(request: Request) {
  const input = z
    .object({
      title: z.string().trim().min(1),
      channel: z.string().trim().min(1),
      duration: z.coerce.number().finite().nonnegative(),
    })
    .safeParse(Object.fromEntries(new URL(request.url).searchParams))
  if (!input.success)
    return Response.json({ error: 'Invalid track.' }, { status: 400 })
  const supabase = createClient(await cookies())
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user)
    return Response.json(
      { error: 'Please sign in to view lyrics.' },
      { status: 401 }
    )
  const signature = lyricsSignature(input.data.title, input.data.channel)
  try {
    const records = await lyricsClient.searchLyrics(
      { track_name: signature.title, artist_name: signature.artist },
      {
        cache: 'no-store',
        signal: request.signal,
      }
    )
    return Response.json(
      selectLyrics(
        lyricsRecordsSchema.parse(records),
        signature,
        input.data.duration
      )
    )
  } catch (error) {
    const limited = error instanceof RequestError && error.status === 429
    return Response.json(
      {
        error: limited
          ? 'Lyrics service is busy. Please try again later.'
          : 'Couldn’t load lyrics. Please try again.',
      },
      { status: limited ? 429 : 502 }
    )
  }
}
