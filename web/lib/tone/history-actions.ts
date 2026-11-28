'use server'

import { createHash } from 'node:crypto'
import { cookies } from 'next/headers'
import { z } from 'zod'
import dayjs from 'dayjs'
import { createClient } from '@/supabase/server'
import { videoIdSchema, searchQuerySchema } from './validation'

const trackSchema = z.object({
  id: videoIdSchema,
  title: z.string(),
  channel: z.string(),
  duration: z.string(),
})
const inputSchema = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('search'), query: searchQuerySchema }),
  z.object({ kind: z.literal('track'), track: trackSchema }),
])
const entrySchema = z.discriminatedUnion('kind', [
  z.object({
    kind: z.literal('search'),
    key: z.string(),
    value: z.string(),
    occurred_at: z.string(),
    expires_at: z.string(),
  }),
  z.object({
    kind: z.literal('track'),
    key: z.string(),
    value: trackSchema,
    occurred_at: z.string(),
    expires_at: z.string(),
  }),
])
export type HistoryEntry = z.infer<typeof entrySchema>

export async function loadHistory() {
  const supabase = createClient(await cookies())
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return { error: 'Please sign in again to load your history.' }
  const entries: HistoryEntry[] = []
  for (let offset = 0; ; offset += 1000) {
    const { data, error } = await supabase
      .from('tone_history')
      .select('*')
      .eq('user_id', user.id)
      .gt('expires_at', new Date().toISOString())
      .order('occurred_at', { ascending: false })
      .order('kind')
      .order('key')
      .range(offset, offset + 999)
    if (error) return { error: 'Couldn’t load your history.' }
    for (const row of data) {
      const entry = entrySchema.safeParse(row)
      if (entry.success) entries.push(entry.data)
    }
    if (data.length < 1000) return { entries }
  }
}

export async function saveHistory(input: z.infer<typeof inputSchema>) {
  const parsed = inputSchema.safeParse(input)
  if (!parsed.success) return { error: 'Couldn’t save this history entry.' }
  const supabase = createClient(await cookies())
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return { error: 'Please sign in again to save your history.' }
  const value = parsed.data
  const now = dayjs()
  const entry: HistoryEntry =
    value.kind === 'search'
      ? {
          kind: 'search',
          key: createHash('sha256')
            .update(value.query.toLowerCase())
            .digest('hex'),
          value: value.query,
          occurred_at: now.toISOString(),
          expires_at: now.add(1, 'month').toISOString(),
        }
      : {
          kind: 'track',
          key: value.track.id,
          value: value.track,
          occurred_at: now.toISOString(),
          expires_at: now.add(1, 'month').toISOString(),
        }
  const { error } = await supabase
    .from('tone_history')
    .upsert({ ...entry, user_id: user.id })
  return error ? { error: 'Couldn’t save your history.' } : { entry }
}
