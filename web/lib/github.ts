import 'server-only'

import { asserts, raise } from '@lenix/lenix'
import { Octokit } from 'octokit'
import { CURRENT_USERNAME } from './utils'
import type { Language } from './types'

const octokit = new Octokit({ auth: process.env.GH_TOKEN })

const VALID_NAMES = [
  'Lenix',
  'lenixdev',
  'LenixDev',
  'Lenixx',
  'tripplerscripts',
  'lenix',
  'TripplerScripts',
  CURRENT_USERNAME,
]

asserts(process.env.GH_TOKEN?.length, 'GH_TOKEN missing')

export const fetchGithubStats = async () => {
  let langs: Language[] = []

  try {
    const ownerRepos = await octokit.paginate(
      octokit.rest.repos.listForAuthenticatedUser,
      { per_page: 100, type: 'all' }
    )

    const merged = new Map<string, number>()

    for (const {
      fork,
      name,
      owner: { login: owner },
    } of ownerRepos) {
      if (!fork && VALID_NAMES.includes(owner)) {
        const { data: langs } = await octokit.rest.repos.listLanguages({
          owner,
          repo: name,
        })
        for (const [lang, bytes] of Object.entries(langs))
          merged.set(lang, (merged.get(lang) ?? 0) + bytes)
      }
    }

    langs = Array.from(merged, ([name, bytes]) => ({ name, bytes })).sort(
      (a, b) => b.bytes - a.bytes
    )

  } catch (err) {
    raise(err)
  }

  return { langs }
}
