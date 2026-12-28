// Renders the portfolio to plain HTML at build time (see scripts/prerender.mjs).
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { setRenderLanguage } from './composables/useLanguage'

export { seo, site, about, skills, faq, products, links } from './content/profile.js'

export function render(lang) {
  setRenderLanguage(lang)
  return renderToString(createSSRApp(App))
}
