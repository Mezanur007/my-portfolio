<template>
  <section id="work" class="wrap sec">
    <h2 class="sec-title"><span dir="ltr">03</span>{{ ui.headings.work[language] }}</h2>
    <div class="work">
      <article v-for="(w, i) in work" :key="w.title.en" v-tilt class="glass card">
        <svg class="art" viewBox="0 0 320 90" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
          <g v-if="i === 0"><path class="flow" d="M0 50H90l14-28 18 52 16-38 10 14h60l12-22 14 36 12-14h74" /></g>
          <g v-else-if="i === 1"><rect x="70" y="8" width="44" height="76" rx="8" /><rect x="170" y="14" width="96" height="60" rx="6" /><path d="M170 30h96M84 74h16" /><path class="flow" d="M114 46h56" /></g>
          <g v-else-if="i === 2"><path d="M40 82V34h44v48M132 82V12h56v70M236 82V46h44v36M20 82h280" /><path d="M52 46h8M66 46h8M52 60h8M66 60h8M146 26h10M164 26h10M146 42h10M164 42h10M146 58h10M164 58h10M248 58h8M262 58h8" /><path class="flow" d="M62 34V8h178v38" /></g>
          <g v-else-if="i === 3"><circle cx="160" cy="18" r="10" /><circle cx="70" cy="68" r="10" /><circle cx="160" cy="68" r="10" /><circle cx="250" cy="68" r="10" /><path class="flow" d="M160 28v30M160 44H70v14M160 44h90v14" /></g>
          <g v-else-if="i === 4"><rect x="60" y="8" width="200" height="74" rx="8" /><path d="M60 26h200M74 17h4M86 17h4M76 68V46l20-14 20 14v22zM134 40h108M134 54h80" /><path class="flow" d="M134 68h96" /></g>
          <g v-else><path v-for="n in 30" :key="n" class="wave" :style="{ animationDelay: (n % 9) * -.13 + 's' }" :d="`M${n * 10 + 4} ${45 - 6 - (n * 13) % 26}v${12 + ((n * 13) % 26) * 2}`" /></g>
        </svg>
        <p class="kind">{{ w.field[language] }}</p>
        <h3>{{ w.title[language] }}</h3>
        <p class="muted">{{ w.text[language] }}</p>
        <p class="stack-line" dir="ltr">{{ w.stack }}</p>
      </article>
    </div>
    <p class="kind note">{{ ui.workNote[language] }}</p>
  </section>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage'
import { vTilt } from '../composables/useTilt'
import { ui, work } from '../content/profile.js'

const { language } = useLanguage()
</script>
