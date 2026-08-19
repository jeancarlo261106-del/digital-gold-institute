import type { MetadataRoute } from 'next'
import { SITE_CONFIG } from '@/lib/constants/site'
import { articles } from '@/lib/data/articles'
import { researchPapers } from '@/lib/data/research'
import { authors } from '@/lib/data/authors'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.url

  const staticPages = [
    { url: base, lastModified: new Date(), priority: 1.0 },
    { url: `${base}/about`, lastModified: new Date(), priority: 0.8 },
    { url: `${base}/articles`, lastModified: new Date(), priority: 0.9 },
    { url: `${base}/research`, lastModified: new Date(), priority: 0.9 },
    { url: `${base}/authors`, lastModified: new Date(), priority: 0.8 },
    { url: `${base}/library`, lastModified: new Date(), priority: 0.7 },
    { url: `${base}/reports`, lastModified: new Date(), priority: 0.8 },
    { url: `${base}/events`, lastModified: new Date(), priority: 0.7 },
    { url: `${base}/newsletter`, lastModified: new Date(), priority: 0.6 },
    { url: `${base}/search`, lastModified: new Date(), priority: 0.5 },
  ]

  const articlePages = articles.map((a) => ({
    url: `${base}/articles/${a.slug}`,
    lastModified: new Date(a.publishedAt),
    priority: 0.85,
  }))

  const researchPages = researchPapers.map((r) => ({
    url: `${base}/research/${r.slug}`,
    lastModified: new Date(r.publishedAt),
    priority: 0.8,
  }))

  const authorPages = authors.map((a) => ({
    url: `${base}/authors/${a.slug}`,
    lastModified: new Date(),
    priority: 0.7,
  }))

  return [...staticPages, ...articlePages, ...researchPages, ...authorPages]
}
