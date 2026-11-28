import { Lrc } from 'lrc-kit'
import { z } from 'zod'

export interface Lyrics {
  lines: { time: number; text: string }[]
  plain: string | null
  instrumental: boolean
}
export const lyricsRecordsSchema = z.array(
  z.object({
    trackName: z.string(),
    artistName: z.string(),
    duration: z.number(),
    instrumental: z.boolean(),
    plainLyrics: z.string().nullable(),
    syncedLyrics: z.string().nullable(),
  })
)

export function lyricsSignature(title: string, channel: string) {
  const cleaned = title
    .replace(
      /\s*[([](?:official\s*)?(?:music\s*)?(?:video|audio|lyric(?:s| video)?|visuali[sz]er|HD|HQ|4K)[^\])]*[\])]/gi,
      ''
    )
    .trim()
  const parts = cleaned.split(/\s[-–—]\s/)
  return {
    title: parts.length > 1 ? parts.slice(1).join(' - ').trim() : cleaned,
    artist:
      parts.length > 1
        ? parts[0].trim()
        : channel.replace(/\s*-\s*Topic$|VEVO$/gi, '').trim(),
  }
}

const normalize = (value: string) =>
  value
    .normalize('NFKD')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, '')

export function selectLyrics(
  records: z.infer<typeof lyricsRecordsSchema>,
  signature: { title: string; artist: string },
  duration: number
): Lyrics {
  const match = records
    .filter(
      record =>
        normalize(record.trackName) === normalize(signature.title) &&
        normalize(record.artistName) === normalize(signature.artist)
    )
    .sort(
      (a, b) =>
        Math.abs(a.duration - duration) - Math.abs(b.duration - duration) ||
        Number(Boolean(b.syncedLyrics)) - Number(Boolean(a.syncedLyrics))
    )[0]
  if (!match) return { lines: [], plain: null, instrumental: false }
  const parsed = match.syncedLyrics ? Lrc.parse(match.syncedLyrics).lyrics : []
  const lines = parsed
    .map(line => ({ time: line.timestamp, text: line.content.trim() }))
    .filter(line => Number.isFinite(line.time) && line.time >= 0)
    .sort((a, b) => a.time - b.time)
  return {
    lines:
      duration > 0 &&
      Math.abs(match.duration - duration) <= 2 &&
      lines.some(line => line.text)
        ? lines
        : [],
    plain: match.plainLyrics || lines.map(line => line.text).join('\n') || null,
    instrumental: match.instrumental,
  }
}
