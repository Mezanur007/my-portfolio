<template>
  <section id="top" class="wrap hero">
    <div>
      <p class="hero-name">{{ ui.name[language] }}</p>
      <h1>{{ ui.headline[language] }}</h1>
      <p class="role">{{ ui.role[language] }}</p>
      <p class="intro">{{ ui.intro[language] }}</p>
      <div class="actions">
        <a class="btn primary" href="#products">{{ ui.seeWork[language] }}</a>
        <a class="btn" href="#contact">{{ ui.connect[language] }}</a>
      </div>
    </div>
    <img class="portrait" src="/img/maruf-960.webp" srcset="/img/maruf-480.webp 480w, /img/maruf-960.webp 960w"
      sizes="(max-width: 860px) 70vw, 420px" width="960" height="1200" fetchpriority="high" :alt="ui.name[language]">
  </section>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage'
import { ui } from '../content/profile.js'

const { language } = useLanguage()
</script>
