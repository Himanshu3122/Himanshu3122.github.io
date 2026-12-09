/*
  Generates public/sitemap.xml at build time so <lastmod> always reflects
  the current deploy instead of a hand-edited date.
  Runs automatically via the `build` script in package.json.
*/
const fs = require('fs')
const path = require('path')

// Keep in sync with SITE_URL in data/site.js
const SITE_URL = 'https://himanshu3122.github.io'

const ROUTES = [
  { path: '/',              changefreq: 'weekly', priority: '1.0' },
  { path: '/publications/', changefreq: 'weekly', priority: '0.9' },
  { path: '/projects/',     changefreq: 'monthly', priority: '0.8' },
]

const today = new Date().toISOString().slice(0, 10)

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map(r => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`).join('\n')}
</urlset>
`

const out = path.join(__dirname, '..', 'public', 'sitemap.xml')
fs.writeFileSync(out, xml)
console.log(`sitemap.xml written (${ROUTES.length} routes, lastmod ${today})`)
