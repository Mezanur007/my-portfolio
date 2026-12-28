<template>
  <section id="products" class="wrap block wide">
    <h2>{{ ui.headings.products[language] }}</h2>
    <ul class="products">
      <li v-for="p in products" :key="p.name" :class="{ plain: !p.image }">
        <img v-if="p.image" :src="p.image" width="960" :height="p.height" loading="lazy" alt="">
        <div>
          <h3><bdi>{{ p.name }}</bdi></h3>
          <p class="kind">{{ p.kind[language] }}</p>
          <p>{{ p.text[language] }}</p>
          <a v-if="p.url" :href="p.url" target="_blank" rel="noopener">{{ ui.visit[language] }} <bdi>{{ host(p.url) }}</bdi></a>
          <span v-else class="kind">{{ ui.internal[language] }}</span>
        </div>
      </li>
    </ul>
  </section>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage'
import { ui, products } from '../content/profile.js'

const { language } = useLanguage()
const host = url => new URL(url).host
</script>
