import type { MetadataRoute } from 'next'
import { toneBasePath } from '@/lib/tone/routing'

export function GET(request: Request) {
  const basePath = toneBasePath(request.headers.get('host'))
  return Response.json(
    {
      name: 'Tonelix',
      start_url: basePath || '/',
      scope: basePath || '/',
      display: 'standalone',
      icons: [{ src: '/icon.png', sizes: '712x712', type: 'image/png' }],
    } satisfies MetadataRoute.Manifest,
    { headers: { 'Content-Type': 'application/manifest+json' } }
  )
}
