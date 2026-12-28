<template>
  <footer id="contact" class="contact">
    <CircuitCanvas />
    <div class="wrap contact-in">
      <p class="prompt" dir="ltr">$ ./connect --with maruf<i class="caret"></i></p>
      <h2 class="grad">{{ ui.headings.contact[language] }}</h2>
      <p class="lead">{{ ui.contactText[language] }}</p>
      <a class="mail" :href="'mailto:' + links.email"><bdi>{{ links.email }}</bdi></a>
      <div class="actions">
        <a class="btn" :href="links.linkedin" target="_blank" rel="noopener">LinkedIn</a>
        <a class="btn" :href="links.github" target="_blank" rel="noopener">GitHub</a>
        <a class="btn" :href="links.company" target="_blank" rel="noopener">b-it.co</a>
        <a class="btn primary" :href="cv" download>{{ ui.downloadCv[language] }}</a>
      </div>
      <p class="foot"><span>© {{ year }} {{ ui.name[language] }}</span><a :href="other.path" :hreflang="otherLang" :lang="otherLang">{{ otherLang === 'ar' ? 'العربية' : 'English' }}</a><a href="/play">{{ ui.play[language] }}</a></p>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { useLanguage } from '../composables/useLanguage'
import { ui, links, cv, seo } from '../content/profile.js'
import CircuitCanvas from './CircuitCanvas.vue'

const { language } = useLanguage()
const otherLang = computed(() => (language.value === 'ar' ? 'en' : 'ar'))
const other = computed(() => seo[otherLang.value])
const year = new Date().getFullYear()
</script>
