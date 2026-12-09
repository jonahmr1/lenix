import { describe, it as test } from 'node:test'
import { deepStrictEqual } from 'node:assert'
import {
  advancePriorityQueue,
  createPriorityQueue,
  moveTrackTier,
  normalizeTiers,
  getPlaylistTiers,
  removeFromQueue,
} from './priority-queue'

const tracks = ['a', 'b', 'c'].map(id => ({
  id,
  title: id,
  channel: '',
  duration: '',
}))

describe('playlist priorities', () => {
  test('closes gaps while preserving priority order and default tiers', () => {
    deepStrictEqual(
      normalizeTiers(['a', 'b', 'c', 'd'], { a: 9, b: 3, c: 9 }),
      {
        a: 3,
        b: 2,
        c: 3,
        d: 1,
      }
    )
    deepStrictEqual(normalizeTiers([], {}), {})
  })

  test('moves selected tracks together without leaving empty tiers', () => {
    deepStrictEqual(
      moveTrackTier(
        ['a', 'b', 'c'],
        { a: 1, b: 2, c: 3 },
        ['b', 'c'],
        'ascend'
      ),
      { a: 2, b: 1, c: 1 }
    )
    deepStrictEqual(
      moveTrackTier(['a', 'b', 'c'], { a: 1, b: 2, c: 3 }, 'a', 'descend'),
      { a: 3, b: 1, c: 2 }
    )
  })

  test('preserves existing tier order and play counts, deduplicating tracks', () => {
    const queue = createPriorityQueue([...tracks, tracks[0]], 'p', {
      'p:a': 1,
      'p:b': 2,
      'p:c': 3,
    })
    deepStrictEqual(
      queue.map(track => track.id),
      ['a', 'a', 'a', 'b', 'b', 'c']
    )
    deepStrictEqual(createPriorityQueue([], 'p', {}), [])
  })

  test('plays every equal-priority track once per cycle', () => {
    deepStrictEqual(
      createPriorityQueue(tracks, 'p', {})
        .map(track => track.id)
        .sort(),
      ['a', 'b', 'c']
    )
  })
})

const state = {
  queue: tracks,
  nextQueue: [tracks[2], tracks[0], tracks[1]],
  queueIndex: 2,
  queuePlaylistId: 'p',
  repeatQueue: true,
  queueTiers: {},
}

test('stops at the end when repeat is off', () => {
  deepStrictEqual(advancePriorityQueue({ ...state, repeatQueue: false }), null)
})

test('wraps into the prepared cycle and skips excluded tracks', () => {
  const next = advancePriorityQueue(state, new Set(['c']))
  deepStrictEqual(next?.currentTrack.id, 'a')
  deepStrictEqual(next?.queueIndex, 1)
  deepStrictEqual(next?.queue, state.nextQueue)
  deepStrictEqual(next?.nextQueue.map(track => track.id).sort(), [
    'a',
    'b',
    'c',
  ])
  deepStrictEqual(advancePriorityQueue(state, new Set(['a', 'b', 'c'])), null)
})

test('resolves only the selected playlist’s tiers and defaults missing tracks', () => {
  deepStrictEqual(
    getPlaylistTiers(['a', 'b', 'c'], 'p', {
      'p:a': 4,
      'p:b': 2,
      'other:c': 9,
    }),
    { a: 3, b: 2, c: 1 }
  )
  deepStrictEqual(getPlaylistTiers([], null, { 'p:a': 4 }), {})
})

test('repeat uses playback priorities after the playlist changes', () => {
  const edited = {
    ...state,
    queueTiers: { 'p:a': 1, 'p:b': 2, 'p:c': 3 },
    trackTiers: { 'p:a': 3, 'p:b': 2, 'p:c': 1, 'p:new': 1 },
    playlists: [{ id: 'p', tracks: ['b', 'c', 'new'] }],
  }
  const next = advancePriorityQueue(edited)
  deepStrictEqual(next?.queue, state.nextQueue)
  deepStrictEqual(
    next?.nextQueue.map(track => track.id),
    ['a', 'a', 'a', 'b', 'b', 'c']
  )
})

test('removing a track also prevents played copies returning when repeat is enabled', () => {
  const playing = {
    ...state,
    queue: [tracks[0], tracks[1], tracks[0], tracks[2]],
    queueIndex: 1,
  }
  const removed = removeFromQueue(playing, 'a')
  deepStrictEqual(removed.queue, [tracks[1], tracks[2]])
  deepStrictEqual(removed.queueIndex, 0)
  deepStrictEqual(removed.nextQueue, [tracks[2], tracks[1]])
  deepStrictEqual(
    advancePriorityQueue({ ...playing, ...removed })?.currentTrack,
    tracks[2]
  )
  deepStrictEqual(
    createPriorityQueue(removed.queue, 'p', playing.queueTiers)
      .map(track => track.id)
      .sort(),
    ['b', 'c']
  )
  deepStrictEqual(playing.queue.length, 4)
})

test('removing a later copy of the current track keeps the next track reachable', () => {
  const playing = {
    ...state,
    queue: [tracks[0], tracks[1], tracks[1], tracks[2]],
    queueIndex: 1,
  }
  const removed = removeFromQueue(playing, 'b')
  deepStrictEqual(removed.queueIndex, 0)
  deepStrictEqual(
    advancePriorityQueue({ ...playing, ...removed })?.currentTrack,
    tracks[2]
  )
  deepStrictEqual(
    removeFromQueue({ queue: [tracks[0]], nextQueue: [], queueIndex: 0 }, 'a'),
    {
      queue: [],
      nextQueue: [],
      queueIndex: -1,
    }
  )
})
