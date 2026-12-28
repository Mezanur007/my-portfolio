import { ref, computed } from 'vue'
import { seo } from '../content/profile.js'

const inBrowser = typeof window !== 'undefined'
const isArabicPath = path => /^\/ar(\.html)?\/?$/.test(path)
const isHomePath = path => path === '/' || path === '/index.html' || isArabicPath(path)

// On the portfolio the address decides the language (/ or /ar), so each has its
// own page for search engines. Other pages (/play) remember the last choice.
function initialLanguage() {
  if (!inBrowser) return 'en'
  const { pathname } = window.location
  if (isArabicPath(pathname)) return 'ar'
  if (isHomePath(pathname)) return 'en'
  return localStorage.getItem('language') === 'ar' ? 'ar' : 'en'
}

const currentLanguage = ref(initialLanguage())

function applyToDocument(lang) {
  if (!inBrowser) return
  const root = document.documentElement
  root.lang = lang
  root.dir = lang === 'ar' ? 'rtl' : 'ltr'
  root.classList.toggle('rtl', lang === 'ar')
}
applyToDocument(currentLanguage.value)

// used by the prerender step
export const setRenderLanguage = lang => { currentLanguage.value = lang }

export function useLanguage() {
  const language = computed(() => currentLanguage.value)
  const isRTL = computed(() => currentLanguage.value === 'ar')
  const dir = computed(() => (isRTL.value ? 'rtl' : 'ltr'))

  function setLanguage(lang) {
    if (!['en', 'ar'].includes(lang)) return
    currentLanguage.value = lang
    localStorage.setItem('language', lang)
    applyToDocument(lang)
    if (isHomePath(window.location.pathname)) {
      history.replaceState(null, '', seo[lang].path + window.location.hash)
      document.title = seo[lang].title
    }
  }

  return { language, isRTL, dir, setLanguage }
}
