import type { SearchTrack } from './search-actions'

export type PriorityTier = number

export function normalizeTiers(ids: string[], tiers: Record<string, number>) {
  const occupied = [...new Set(ids.map(id => tiers[id] ?? 1))].sort(
    (a, b) => a - b
  )
  const positions = new Map(occupied.map((tier, index) => [tier, index + 1]))
  return Object.fromEntries(ids.map(id => [id, positions.get(tiers[id] ?? 1)!]))
}

export function getPlaylistTiers(
  ids: string[],
  playlistId: string | null | undefined,
  tiers: Record<string, PriorityTier>
) {
  return normalizeTiers(
    ids,
    Object.fromEntries(ids.map(id => [id, tiers[`${playlistId}:${id}`] ?? 1]))
  )
}

export function moveTrackTier(
  ids: string[],
  tiers: Record<string, number>,
  id: string | string[],
  target: number | 'ascend' | 'descend'
) {
  const selected = Array.isArray(id) ? id : [id]
  const next = normalizeTiers(ids, tiers)
  if (target === 'ascend') {
    for (const track of ids) next[track]++
    for (const track of selected) next[track] = 1
  } else {
    const tier =
      target === 'descend' ? Math.max(...Object.values(next)) + 1 : target
    for (const track of selected) next[track] = tier
  }
  return normalizeTiers(ids, next)
}

export function createPriorityQueue(
  tracks: SearchTrack[],
  playlistId: string,
  tiers: Record<string, PriorityTier>
) {
  const unique = [...new Map(tracks.map(track => [track.id, track])).values()]
  const normalized = getPlaylistTiers(
    unique.map(track => track.id),
    playlistId,
    tiers
  )
  const count = Math.max(0, ...Object.values(normalized))
  const queue: SearchTrack[] = []
  for (let tier = 1; tier <= count; tier++) {
    const group = unique.filter(track => normalized[track.id] === tier)
    for (let pass = 0; pass < count - tier + 1; pass++) {
      const shuffled = [...group]
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
      }
      queue.push(...shuffled)
    }
  }
  return queue
}

// Both automatic advancement and the Next button use the same cycle boundary.
export function advancePriorityQueue(
  state: {
    queue: SearchTrack[]
    nextQueue: SearchTrack[]
    queueIndex: number
    queuePlaylistId: string | null
    repeatQueue: boolean
    queueTiers: Record<string, number>
  },
  excluded: ReadonlySet<string> = new Set()
) {
  let wraps = state.queueIndex + 1 >= state.queue.length
  if (wraps && !state.repeatQueue) return null
  let queue = wraps ? state.nextQueue : state.queue
  let queueIndex = wraps ? 0 : state.queueIndex + 1
  while (queue[queueIndex] && excluded.has(queue[queueIndex].id)) queueIndex++
  if (queueIndex >= queue.length && !wraps && state.repeatQueue) {
    wraps = true
    queue = state.nextQueue
    queueIndex = queue.findIndex(track => !excluded.has(track.id))
  }
  if (!queue[queueIndex]) return null
  return {
    queue,
    queueIndex,
    currentTrack: queue[queueIndex],
    pendingSearchPlay: null,
    nextQueue: wraps
      ? createPriorityQueue(
          queue,
          state.queuePlaylistId ?? '',
          state.queueTiers
        )
      : state.nextQueue,
  }
}

export function removeFromQueue(
  state: {
    queue: SearchTrack[]
    nextQueue: SearchTrack[]
    queueIndex: number
  },
  trackId: string
) {
  return {
    queue: state.queue.filter(track => track.id !== trackId),
    nextQueue: state.nextQueue.filter(track => track.id !== trackId),
    queueIndex:
      state.queue
        .slice(0, state.queueIndex + 1)
        .filter(track => track.id !== trackId).length - 1,
  }
}
