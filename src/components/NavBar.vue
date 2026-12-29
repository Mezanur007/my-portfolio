<template>
  <header class="nav">
    <div class="wrap nav-row">
      <a class="brand" href="#top" :aria-label="ui.name[language]">
        <img src="/favicon.svg" alt="" width="32" height="32">
        <span>{{ ui.name[language] }}</span>
      </a>
      <nav :class="{ open }" id="nav-links">
        <a v-for="(label, id) in ui.nav" :key="id" :href="'#' + id" @click="open = false">{{ label[language] }}</a>
        <a v-for="id in sections" :key="id" :href="(language === 'ar' ? '/ar/' : '/') + id + '/'">{{ sectionNames[id][language] }}</a>
        <a :href="(language === 'ar' ? '/ar' : '') + '/life/'">{{ life.title[language] }}</a>
      </nav>
      <div class="nav-tools">
        <button type="button" class="tool kbd" :aria-label="tech.command[language]" @click="$emit('command')"><kbd dir="ltr">⌘K</kbd></button>
        <button type="button" class="tool" :lang="language === 'en' ? 'ar' : 'en'" @click="setLanguage(language === 'en' ? 'ar' : 'en')">
          {{ ui.otherLang[language] }}
        </button>
        <button type="button" class="tool icon" :aria-label="ui.theme[language]" :aria-pressed="isDark" @click="toggleTheme">
          <svg v-if="isDark" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8" /></svg>
          <svg v-else viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 13.2A8.5 8.5 0 1 1 10.8 3.5a6.8 6.8 0 0 0 9.7 9.7z" /></svg>
        </button>
        <button type="button" class="tool icon menu" aria-label="Menu" aria-controls="nav-links" :aria-expanded="open" @click="open = !open">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path v-if="open" d="M6 6l12 12M18 6L6 18" /><path v-else d="M4 7h16M4 12h16M4 17h16" /></svg>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref } from 'vue'
import { useLanguage } from '../composables/useLanguage'
import { useTheme } from '../composables/useTheme'
import { ui, tech, sectionNames } from '../content/profile.js'
import { life } from '../content/life.js'

const { language, setLanguage } = useLanguage()
const sections = __SECTIONS__
const { isDark, toggleTheme } = useTheme()
const open = ref(false)
defineEmits(['command'])
</script>
