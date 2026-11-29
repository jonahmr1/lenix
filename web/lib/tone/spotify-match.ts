import type { SearchTrack } from './search-actions'
import type { SpotifyTrack } from './spotify-playlist'

const normalize = (value: string) =>
  value
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()

export function matchSpotifyTrack(song: SpotifyTrack, tracks: SearchTrack[]) {
  const songTitle = normalize(song.title)
  const titleWords = songTitle.split(' ')
  const artist = normalize(song.subtitle)
  const ranked = tracks
    .map(track => {
      const title = normalize(track.title)
      const artistMatch = normalize(`${track.title} ${track.channel}`).includes(
        artist
      )
      const titleMatch =
        titleWords.filter(word => title.includes(word)).length /
        titleWords.length
      const seconds = track.duration
        .split(':')
        .reduce((total, part) => total * 60 + Number(part), 0)
      const difference = Math.abs(seconds - song.duration / 1000)
      const otherVersion = [
        'live',
        'remix',
        'cover',
        'karaoke',
        'slowed',
        'sped up',
      ].some(version => title.includes(version) && !songTitle.includes(version))
      return {
        id: track.id,
        score:
          titleMatch * 5 +
          Number(artistMatch) * 3 +
          (difference < 10 ? 2 : difference < 30 ? 1 : 0) -
          Number(otherVersion) * 4,
        eligible: titleMatch >= 0.7 && artistMatch,
      }
    })
    .filter(track => track.eligible)
    .sort((a, b) => b.score - a.score)
  return ranked[0]?.id ?? null
}
