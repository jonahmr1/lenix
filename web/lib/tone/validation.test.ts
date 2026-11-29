import { it } from 'node:test'
import { deepStrictEqual, strictEqual } from 'node:assert'
import { trackMembershipSchema, trackTierSchema } from './validation'

const playlistId = '123e4567-e89b-42d3-a456-426614174000'
const track = 'abcdefghijk'

it('normalizes single and duplicate track selections consistently', () => {
  for (const videoId of [track, [track, track]]) {
    deepStrictEqual(
      trackMembershipSchema.parse({ playlistId, videoId, included: true })
        .videoId,
      [track]
    )
    deepStrictEqual(
      trackTierSchema.parse({ playlistId, videoId, target: 'ascend' }).videoId,
      [track]
    )
  }
})

it('rejects the whole selection when empty or containing an invalid track', () => {
  for (const videoId of [[], [track, 'invalid'], null, undefined]) {
    strictEqual(
      trackMembershipSchema.safeParse({ playlistId, videoId, included: false })
        .success,
      false
    )
    strictEqual(
      trackTierSchema.safeParse({ playlistId, videoId, target: 1 }).success,
      false
    )
  }
})

it('preserves playlist, membership, and tier validation', () => {
  strictEqual(
    trackMembershipSchema.safeParse({
      playlistId: 'invalid',
      videoId: track,
      included: true,
    }).success,
    false
  )
  strictEqual(
    trackMembershipSchema.safeParse({
      playlistId,
      videoId: track,
      included: 'true',
    }).success,
    false
  )
  for (const target of [0, -1, 1.5, 'other']) {
    strictEqual(
      trackTierSchema.safeParse({ playlistId, videoId: track, target }).success,
      false
    )
  }
  for (const target of [1, 3, 'ascend', 'descend']) {
    strictEqual(
      trackTierSchema.safeParse({ playlistId, videoId: track, target }).success,
      true
    )
  }
})
