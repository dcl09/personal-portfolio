import type { MetadataRoute } from 'next'
import { niaefeup, projects, robotair } from '@/lib/content'
import { siteUrl } from '@/lib/site-url'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/projects/',
    ...projects.map(({ slug }) => `/projects/${slug}/`),
    `${robotair.link.href}/`,
    `${niaefeup.link.href}/`,
  ]

  return paths.map((path) => ({ url: siteUrl(path) }))
}
