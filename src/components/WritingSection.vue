<template>
  <section id="writing" class="wrap sec">
    <h2 class="sec-title"><span dir="ltr">04</span>{{ ui.headings.writing[language] }}</h2>
    <div class="trio">
      <a v-for="p in posts" :key="p.url" v-tilt class="glass card post" :href="p.url" target="_blank" rel="noopener">
        <h3>{{ p.title[language] }}</h3>
        <p class="muted">{{ p.text[language] }}</p>
        <span class="go">{{ ui.readPost[language] }}</span>
      </a>
    </div>
    <a class="btn" :href="links.linkedin" target="_blank" rel="noopener">{{ ui.follow[language] }}</a>

    <h2 id="open-source" class="sec-title sub"><span dir="ltr">05</span>{{ ui.headings.openSource[language] }}</h2>
    <div class="trio">
      <a v-for="o in openSource" :key="o.url" v-tilt class="glass card repo" :href="o.url" target="_blank" rel="noopener">
        <p class="repo-name" dir="ltr"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4a2 2 0 0 1 2-2h12v16H7a2 2 0 0 0-2 2zM5 20a2 2 0 0 0 2 2h12v-4" /></svg>{{ o.name }}</p>
        <p class="muted">{{ o.text[language] }}</p>
      </a>
    </div>
  </section>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage'
import { vTilt } from '../composables/useTilt'
import { ui, posts, openSource, links } from '../content/profile.js'

const { language } = useLanguage()
</script>
