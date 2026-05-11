import { NextResponse } from 'next/server'

const baseUrl = 'https://habibsystems.com'

const staticRoutes = [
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

export async function GET() {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9
        http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${staticRoutes.map((route) => `  <url>
    <loc>${baseUrl}${route}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>${route === '' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${route === '' ? '1.0' : route.includes('/services/') ? '0.9' : '0.8'}</priority>
  </url>`).join('\n')}
</urlset>`

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  })
}