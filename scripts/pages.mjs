// Writes /blog, /case-studies and /life (and /ar/...) as plain static pages.
// DRAFTS=1 npm run build includes drafts, marked noindex, for reading locally.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { articles, sections, visible } from '../src/content/articles.js'
import { life, gallery } from '../src/content/life.js'

const SITE = 'https://maruf.b-it.co'
const drafts = process.env.DRAFTS === '1'
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

for (const a of articles) {
  if (a.draft) continue
  if (!a.date) throw new Error(`${a.slug}: a published article needs a date`)
  const text = Object.values(a.body).flat().flatMap(b => (typeof b === 'string' ? [b] : b.h ? [b.h] : b.list))
  if (text.some(x => /^\[/.test(x))) throw new Error(`${a.slug}: still has a [bracketed note]`)
}

const ui = {
  en: { home: '/', name: 'Mezanur Maruf', other: 'العربية', draft: 'Draft, not published', theme: 'Light or dark' },
  ar: { home: '/ar', name: 'ميزانور معروف', other: 'English', draft: 'مسودة غير منشورة' , theme: 'فاتح أو داكن' },
}
const href = (lang, ...parts) => `${lang === 'ar' ? '/ar' : ''}/${parts.join('/')}/`

function page({ lang, path, title, description, main, data, noindex }) {
  const home = readFileSync('dist/index.html', 'utf8')
  // same styles and fonts as the home page
  const assets = home.match(/<link[^>]+(fonts\.googleapis|fonts\.gstatic|\.css)[^>]*>/g).join('\n')
  const otherLang = lang === 'en' ? 'ar' : 'en'
  const otherPath = lang === 'en' ? `/ar${path}` : path.slice(3)
  const links = Object.entries(sections).filter(([id]) => visible(drafts).some(a => a.section === id))
    .map(([id, s]) => `<a href="${href(lang, id)}">${s.title[lang]}</a>`).join('')
    + `<a href="${href(lang, 'life')}">${life.title[lang]}</a>`
  return `<!doctype html>
<html lang="${lang}"${lang === 'ar' ? ' dir="rtl" class="rtl"' : ''}>
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${noindex ? '<meta name="robots" content="noindex">' : ''}
<link rel="canonical" href="${SITE}${path}">
<link rel="alternate" hreflang="${lang}" href="${SITE}${path}"><link rel="alternate" hreflang="${otherLang}" href="${SITE}${otherPath}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${SITE}${path}"><meta property="og:image" content="${SITE}/og.jpg"><meta name="twitter:card" content="summary_large_image">
<script>try{if(localStorage.getItem('theme')!=='light')document.documentElement.classList.add('dark')}catch(e){}</script>
${data ? `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>` : ''}
${assets}
</head>
<body>
<header class="nav wrap"><div class="nav-row">
  <a class="brand" href="${ui[lang].home}"><img src="/favicon.svg" width="28" height="28" alt=""><span>${ui[lang].name}</span></a>
  <div class="page-links">${links}</div>
  <div class="nav-tools">
    <a class="tool" href="${otherPath}" lang="${otherLang}">${ui[lang].other}</a>
    <button type="button" class="tool icon" aria-label="${ui[lang].theme}" onclick="const d=document.documentElement.classList.toggle('dark');localStorage.setItem('theme',d?'dark':'light')">◐</button>
  </div>
</div></header>
<main class="wrap sec">${main}</main>
</body>
</html>`
}

function write(path, html) {
  mkdirSync(`dist${path}`, { recursive: true })
  writeFileSync(`dist${path}index.html`, html)
}

const block = b => typeof b === 'string'
  ? `<p${/^\[/.test(b) ? ' class="todo"' : ''}>${esc(b)}</p>`
  : b.h ? `<h2>${esc(b.h)}</h2>` : `<ol>${b.list.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`

// photos open in a <dialog>; videos load and play only when tapped
function lifeMain(lang) {
  const tile = p => {
    const r = +(p.w / p.h).toFixed(4), text = esc(p.text[lang])
    const media = p.video
      ? `<div class="shot"><video controls muted playsinline preload="none" poster="/life/${p.file}-s.webp" src="/life/${p.file}.mp4" aria-label="${text}"></video></div>`
      : `<button type="button" class="shot" data-full="/life/${p.file}.webp"><img src="/life/${p.file}-s.webp" width="${p.w}" height="${p.h}" alt="${text}" loading="lazy" decoding="async"></button>`
    return `<figure class="tile${r > .8 ? ' wide' : ''}" style="--r:${r}">${media}<figcaption>${text}</figcaption></figure>`
  }
  const groups = gallery.map(g => `<section class="life-group" id="${g.id}"><h2>${g.title[lang]}</h2><div class="row">${g.items.map(tile).join('')}</div></section>`).join('')
  return `<h1 class="page-title grad">${life.title[lang]}</h1><p class="lead muted">${life.intro[lang]}</p>${groups}
<dialog class="lightbox"><img alt=""><p></p><button type="button">${life.close[lang]}</button></dialog>
<script>
const box = document.querySelector('.lightbox'), big = box.querySelector('img')
document.querySelectorAll('[data-full]').forEach(b => b.onclick = () => {
  big.src = b.dataset.full; big.alt = box.querySelector('p').textContent = b.querySelector('img').alt; box.showModal()
})
box.onclick = e => { if (e.target !== big) box.close() }
</script>`
}

export function writePages() {
  const urls = []
  const list = visible(drafts)
  for (const lang of ['en', 'ar']) {
    for (const [id, section] of Object.entries(sections)) {
      const items = list.filter(a => a.section === id)
      if (!items.length) continue
      const index = href(lang, id)
      write(index, page({
        lang, path: index, noindex: items.every(a => a.draft),
        title: `${section.title[lang]} | ${ui[lang].name}`, description: section.intro[lang],
        main: `<h1 class="page-title grad">${section.title[lang]}</h1><p class="lead muted">${section.intro[lang]}</p><div class="trio">${items.map(a =>
          `<a class="glass card post" href="${href(lang, id, a.slug)}">${a.draft ? `<p class="draft">${ui[lang].draft}</p>` : ''}<h2>${esc(a.title[lang])}</h2><p class="muted">${esc(a.summary[lang])}</p></a>`).join('')}</div>`,
      }))
      if (items.some(a => !a.draft)) urls.push(SITE + index)

      for (const a of items) {
        const path = href(lang, id, a.slug)
        write(path, page({
          lang, path, noindex: a.draft, title: `${a.title[lang]} | ${ui[lang].name}`, description: a.summary[lang],
          data: {
            '@context': 'https://schema.org', '@type': id === 'blog' ? 'BlogPosting' : 'Article',
            headline: a.title[lang], description: a.summary[lang], inLanguage: lang, url: SITE + path, image: `${SITE}/og.jpg`,
            ...(a.date && { datePublished: a.date }),
            author: { '@type': 'Person', '@id': `${SITE}/#person`, name: 'Mezanur Rahman Maruf', url: `${SITE}/` },
          },
          main: `<article class="prose"><a class="back" href="${index}">${section.title[lang]}</a>${a.draft ? `<p class="draft">${ui[lang].draft}</p>` : ''}<h1>${esc(a.title[lang])}</h1><p class="lead muted">${esc(a.summary[lang])}</p>${a.date ? `<p class="kind">${a.date}</p>` : ''}${a.body[lang].map(block).join('')}</article>`,
        }))
        if (!a.draft) urls.push(SITE + path)
      }
    }
  }
  for (const lang of ['en', 'ar']) {
    const path = href(lang, 'life')
    write(path, page({ lang, path, title: `${life.title[lang]} | ${ui[lang].name}`, description: life.intro[lang], main: lifeMain(lang) }))
    urls.push(SITE + path)
  }
  return urls
}
