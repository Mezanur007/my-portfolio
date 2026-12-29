<template>
  <section id="answers" class="wrap sec">
    <h2 class="sec-title"><span dir="ltr">09</span>{{ faqTitle[language] }}</h2>
    <div class="faq">
      <div v-for="f in faq" :key="f.q.en" class="glass card">
        <h3>{{ f.q[language] }}</h3>
        <p class="muted">{{ f.a[language] }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage'
import { faq, faqTitle } from '../content/profile.js'

const { language } = useLanguage()
</script>
