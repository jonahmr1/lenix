import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { toneBasePath, toneOrigin } from '@/lib/tone/routing'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const origin =
    toneBasePath((await headers()).get('host')) === ''
      ? toneOrigin
      : 'https://lenix.dev'
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${origin}/sitemap.xml`,
  }
}
