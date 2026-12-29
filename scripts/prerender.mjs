// Puts the rendered page into dist/index.html and writes dist/ar.html and the sitemap,
// so search engines and link previews read real content without running JavaScript.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { render, seo, site, about, skills, faq, products, links } from '../dist-ssr/entry-server.mjs'
import { writePages } from './pages.mjs'
import { articles, sections } from '../src/content/articles.js'

const template = readFileSync('dist/index.html', 'utf8')
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function structuredData(lang) {
  const page = seo[lang]
  const person = {
    '@type': 'Person',
    '@id': `${site}/#person`,
    name: 'Mezanur Rahman Maruf',
    alternateName: ['Mezanur Maruf', 'Maruf', 'ميزانور معروف'],
    jobTitle: 'Co-Founder & CTO',
    description: about[0][lang],
    url: `${site}/`,
    image: `${site}/img/maruf-960.webp`,
    email: 'mailto:maruf@b-it.co',
    worksFor: { '@type': 'Organization', name: 'BI Technology', alternateName: 'B-IT', url: 'https://b-it.co/' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Bangladesh University of Business & Technology' },
    address: { '@type': 'PostalAddress', addressLocality: 'Riyadh', addressCountry: 'SA' },
    knowsAbout: skills.flatMap(s => s.items.map(i => i.en)),
    knowsLanguage: ['en', 'ar', 'bn'],
    sameAs: ['https://www.linkedin.com/in/mezanur-rahman-maruf/', 'https://github.com/Mezanur007'],
  }
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'ProfilePage', '@id': `${site}${page.path}#page`, url: `${site}${page.path}`, name: page.title, inLanguage: lang, mainEntity: { '@id': `${site}/#person` } },
      { '@type': 'WebSite', '@id': `${site}/#website`, url: `${site}/`, name: 'Mezanur Maruf' },
      person,
      { '@type': 'FAQPage', '@id': `${site}${page.path}#answers`, inLanguage: lang, mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q[lang], acceptedAnswer: { '@type': 'Answer', text: f.a[lang] } })) },
    ],
  }).replace(/</g, '\\u003c')
}

// every replacement must find its tag, or the build stops
function swap(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`prerender: ${pattern} not found in index.html`)
  return html.replace(pattern, () => value)
}

for (const lang of ['en', 'ar']) {
  const { path, title, description } = seo[lang]
  const url = site + path
  let html = template
  if (lang === 'ar') html = swap(html, /<html lang="en">/, '<html lang="ar" dir="rtl" class="rtl">')
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
  html = swap(html, /(?<=<meta name="description" content=")[^"]*/, esc(description))
  html = swap(html, /(?<=<link rel="canonical" href=")[^"]*/, url)
  html = swap(html, /(?<=<meta property="og:url" content=")[^"]*/, url)
  html = swap(html, /(?<=<meta property="og:title" content=")[^"]*/, esc(title))
  html = swap(html, /(?<=<meta property="og:description" content=")[^"]*/, esc(description))
  html = swap(html, /<script type="application\/ld\+json">.*?<\/script>/s, `<script type="application/ld+json">${structuredData(lang)}</script>
    <link rel="alternate" hreflang="en" href="${site}/">
    <link rel="alternate" hreflang="ar" href="${site}/ar">
    <link rel="alternate" hreflang="x-default" href="${site}/">
    <meta property="og:locale" content="${lang === 'ar' ? 'ar_SA' : 'en_US'}">`)
  html = swap(html, /<div id="app"><\/div>/, `<div id="app">${await render(lang)}</div>`)
  writeFileSync(lang === 'ar' ? 'dist/ar.html' : 'dist/index.html', html)
}

const pages = writePages()
const alternates = Object.entries(seo).map(([l, p]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${site}${p.path}"/>`).join('')
const today = new Date().toISOString().slice(0, 10)
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${Object.values(seo).map(p => `  <url><loc>${site}${p.path}</loc><lastmod>${today}</lastmod>${alternates}</url>`).join('\n')}
${pages.map(u => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`)
// llms.txt: a plain summary for AI assistants, built from the same content as the site
const published = articles.filter(a => !a.draft)
writeFileSync('dist/llms.txt', `# Mezanur Rahman Maruf

> ${seo.en.description}

## Answers
${faq.map(f => `### ${f.q.en}\n${f.a.en}`).join('\n\n')}

## Products
${products.map(p => `- ${p.url ? `[${p.name}](${p.url})` : p.name}: ${p.text.en}`).join('\n')}
${Object.entries(sections).map(([id, s]) => `
## ${s.title.en}
${published.filter(a => a.section === id).map(a => `- [${a.title.en}](${site}/${id}/${a.slug}/): ${a.summary.en}`).join('\n')}`).join('\n')}

## Profiles
- [Website](${site}/) and [Arabic version](${site}/ar)
- [LinkedIn](${links.linkedin})
- [GitHub](${links.github})
- [Life](${site}/life/): photos from events, team meetings and outings
- Email: ${links.email}
`)
rmSync('dist-ssr', { recursive: true, force: true })
console.log('prerendered: dist/index.html, dist/ar.html, dist/sitemap.xml')
