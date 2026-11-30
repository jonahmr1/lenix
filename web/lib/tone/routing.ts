export const toneOrigin = 'https://tone.lenix.dev'

export function toneBasePath(host: string | null) {
  return host?.split(':')[0] === 'tone.lenix.dev' ? '' : '/tone'
}

export function tonePublicUrl(href: string) {
  const url = new URL(href, 'https://lenix.dev')
  if (
    ['lenix.dev', 'www.lenix.dev'].includes(url.hostname) &&
    (url.pathname === '/tone' || url.pathname.startsWith('/tone/'))
  ) {
    return `${toneOrigin}${url.pathname.slice(5) || '/'}${url.search}${url.hash}`
  }
  return href
}
