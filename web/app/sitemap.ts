import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { toneBasePath, toneOrigin } from '@/lib/tone/routing'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (toneBasePath((await headers()).get('host')) === '') {
    return [{ url: toneOrigin }]
  }
  return [
    ...['', '/contact', '/docs', '/legal'].map(path => ({
      url: `https://lenix.dev${path}`,
    })),
    { url: toneOrigin },
  ]
}
