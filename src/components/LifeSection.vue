<template>
  <section id="life" class="wrap sec">
    <h2 class="sec-title"><span dir="ltr">06</span>{{ life.title[language] }}</h2>
    <p class="muted life-intro">{{ life.intro[language] }}</p>
    <div class="shots">
      <a v-for="p in teaser" :key="p.file" class="shot" :href="page">
        <img :src="`/life/${p.file}-s.webp`" :alt="p.text[language]" loading="lazy" decoding="async">
        <span>{{ p.text[language] }}</span>
      </a>
    </div>
    <a class="btn" :href="page">{{ life.more[language] }}</a>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { useLanguage } from '../composables/useLanguage'
import { life, teaser } from '../content/life.js'

const { language } = useLanguage()
const page = computed(() => (language.value === 'ar' ? '/ar' : '') + '/life/')
</script>
