import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://habibsystems.com'

  const routes = [
    '',
    '/about',
    '/contact',
    '/careers',
    '/services/ai-ml',
    '/services/software-development',
    '/services/data-analytics',
    '/services/digital-transformation',
    '/case-studies',
    '/case-studies/healthcare-ai-scheduling',
    '/case-studies/enterprise-data-warehouse',
    '/case-studies/cloud-migration-manufacturing',
    '/blog',
    '/blog/5-signs-your-business-needs-ai-automation',
  ]

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : route === '/services/ai-ml' ? 0.9 : 0.8,
  }))
}