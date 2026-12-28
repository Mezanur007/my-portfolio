<template>
  <section id="products" class="wrap sec">
    <h2 class="sec-title"><span dir="ltr">02</span>{{ ui.headings.products[language] }}</h2>
    <div class="bento">
      <article v-for="(p, i) in products" :key="p.name" v-tilt class="glass card" :class="'b' + i">
        <div class="browser" v-if="p.image">
          <div class="browser-bar" dir="ltr"><i></i><i></i><i></i><span>{{ host(p.url) }}</span></div>
          <img :src="p.image" width="960" :height="p.height" loading="lazy" alt="">
        </div>
        <div class="bars" v-else aria-hidden="true"><i v-for="n in 14" :key="n" :style="{ '--h': 24 + (n * 37) % 70 + '%', '--d': n * .12 + 's' }"></i></div>
        <div class="card-body">
          <p class="kind">{{ p.kind[language] }}</p>
          <h3><bdi>{{ p.name }}</bdi></h3>
          <p class="muted">{{ p.text[language] }}</p>
          <a v-if="p.url" class="go" :href="p.url" target="_blank" rel="noopener">{{ ui.visit[language] }} <bdi>{{ host(p.url) }}</bdi></a>
          <span v-else class="kind">{{ ui.internal[language] }}</span>
        </div>
      </article>
    </div>
  </section>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage'
import { vTilt } from '../composables/useTilt'
import { ui, products } from '../content/profile.js'

const { language } = useLanguage()
const host = url => new URL(url).host
</script>
