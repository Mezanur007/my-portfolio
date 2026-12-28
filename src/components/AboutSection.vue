<template>
  <section id="about" class="wrap sec about">
    <div>
      <h2 class="sec-title"><span dir="ltr">00</span>{{ ui.headings.about[language] }}</h2>
      <p v-for="(p, i) in about" :key="p.en" :class="i ? 'muted' : 'lead'">{{ p[language] }}</p>
    </div>
    <div class="stats">
      <div v-for="f in company.figures" :key="f.value" v-tilt class="glass stat">
        <strong class="grad"><bdi>{{ f.value }}</bdi></strong><span>{{ f.label[language] }}</span>
      </div>
      <p class="kind">{{ company.label[language] }}</p>
    </div>
  </section>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage'
import { vTilt } from '../composables/useTilt'
import { ui, about, company } from '../content/profile.js'

const { language } = useLanguage()
</script>
