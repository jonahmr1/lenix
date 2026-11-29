import 'server-only'

import { asserts, raise, waste } from '@lenix/lenix'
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
  const lines = { added: 0, removed: 0 }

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

    const targets = ownerRepos.filter(({ owner }) =>
      VALID_NAMES.includes(owner.login)
    )

    for (const {
      owner: { login: owner },
      name: repo,
    } of targets) {
      const { data, status } = await octokit.rest.repos.getContributorsStats({
        owner,
        repo,
      })
      if (status === 202) {
        console.warn(
          `github has an error with: ${owner}/${repo}, falling back...`
        )

        let added = 0
        let deleted = 0
        const seenRefs = new Set<string>()

        const pages = octokit.paginate.iterator(
          octokit.rest.repos.listCommits,
          {
            owner,
            repo,
            per_page: 100,
          }
        )

        for await (const { data } of pages) {
          for (const { sha: ref, author } of data) {
            if (author?.login !== CURRENT_USERNAME) continue
            if (seenRefs.has(ref)) continue
            seenRefs.add(ref)

            const { data: commit } = await octokit.rest.repos.getCommit({
              owner,
              repo,
              ref,
            })
            added += commit.stats?.additions ?? 0
            deleted += commit.stats?.deletions ?? 0

            await waste(100)
          }
        }
        lines.added += added
        lines.removed += deleted
        continue
      }

      for (const contributor of Array.isArray(data) ? data : []) {
        if (contributor.author?.login !== CURRENT_USERNAME) continue
        for (const week of contributor.weeks) {
          lines.added += week.a ?? 0
          lines.removed += week.d ?? 0
        }
      }
    }
  } catch (err) {
    raise(err)
  }

  return { lines, langs }
}
