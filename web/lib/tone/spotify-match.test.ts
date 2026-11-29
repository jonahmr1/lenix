import { it } from 'node:test'
import { strictEqual } from 'node:assert'
import { matchSpotifyTrack } from './spotify-match'

const song = {
  title: 'Let It Happen',
  subtitle: 'Tame Impala',
  duration: 467000,
  entityType: 'track',
}
const original = {
  id: 'original',
  title: 'Tame Impala - Let It Happen',
  channel: 'Tame Impala',
  duration: '7:47',
}

it('prefers the original over a different version or duration', () => {
  strictEqual(
    matchSpotifyTrack(song, [
      { ...original, id: 'live', title: original.title + ' Live' },
      { ...original, id: 'short', duration: '3:00' },
      original,
    ]),
    'original'
  )
})

it('keeps a requested remix eligible and preserves the first tied match', () => {
  const remix = { ...original, id: 'remix', title: original.title + ' Remix' }
  strictEqual(
    matchSpotifyTrack({ ...song, title: song.title + ' Remix' }, [
      original,
      remix,
      { ...remix, id: 'duplicate' },
    ]),
    'remix'
  )
})

it('rejects unrelated titles and artists, including empty results', () => {
  strictEqual(
    matchSpotifyTrack(song, [
      { ...original, title: 'Another Song' },
      { ...original, title: song.title, channel: 'Another Artist' },
    ]),
    null
  )
  strictEqual(matchSpotifyTrack(song, []), null)
})

it('normalizes accents and punctuation without changing the matching rules', () => {
  strictEqual(
    matchSpotifyTrack(song, [
      { ...original, title: 'LET IT HAPPEN!', channel: 'Támé Impala' },
    ]),
    'original'
  )
})
