<template>
  <section id="work" class="wrap block">
    <h2>{{ ui.headings.work[language] }}</h2>
    <div>
      <ul class="rows">
        <li v-for="w in work" :key="w.title.en">
          <span class="meta">{{ w.field[language] }}</span>
          <div>
            <h3>{{ w.title[language] }}</h3>
            <p>{{ w.text[language] }}</p>
            <p class="meta"><bdi>{{ w.stack }}</bdi></p>
          </div>
        </li>
      </ul>
      <p class="meta note">{{ ui.workNote[language] }}</p>
    </div>
  </section>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage'
import { ui, work } from '../content/profile.js'

const { language } = useLanguage()
</script>
