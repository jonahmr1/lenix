import 'server-only'

import { asserts } from '@lenix/lenix'
import { connection } from 'next/server'
import { createAnon } from '../supabase/common'
import type { fetchGithubStats } from './github'

export const get = async () => {
  await connection()

  const supabase = createAnon()

  return {
    stats: async () => {
      const { data, error } = await supabase
        .from('stats')
        .select('data, updated_at')
        .eq('id', 1)
        .single()
        .overrideTypes<{
          data: Awaited<ReturnType<typeof fetchGithubStats>>
        }>()

      asserts(!error, JSON.stringify(error))

      return data
    },
    journey: async () => {
      const { data, error } = await supabase
        .from('journey')
        .select('*')
        .order('date', { ascending: true })

      asserts(!error, JSON.stringify(error))

      return data
    },
    legal: async () => {
      const { data, error } = await supabase
        .from('legal')
        .select('id, type, key, value, updated_at')

      asserts(!error, JSON.stringify(error))

      return data
    },
  }
}
