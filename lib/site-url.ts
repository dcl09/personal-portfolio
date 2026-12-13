const siteOrigin = 'https://daniellobo.dev'

export function siteUrl(path: string) {
  return new URL(path, siteOrigin).href
}
