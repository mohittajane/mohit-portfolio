import { SitemapStream, streamToPromise } from 'sitemap'
import { Readable } from 'stream'

export default async function handler(req, res) {
  try {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://your-domain.com'
    const links = [
      { url: '/', changefreq: 'daily', priority: 1.0 },
      { url: '/#projects', changefreq: 'weekly', priority: 0.8 },
    ]

    const stream = new SitemapStream({ hostname: siteUrl })
    const xml = await streamToPromise(Readable.from(links).pipe(stream))
    res.writeHead(200, { 'Content-Type': 'application/xml' })
    res.end(xml.toString())
  } catch (e) {
    res.status(500).end()
  }
}
