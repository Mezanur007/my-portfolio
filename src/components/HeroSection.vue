<template>
  <section id="top" class="hero">
    <CircuitCanvas />
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="chip"><i class="led"></i>{{ ui.role[language] }}</p>
        <h1><span class="grad">{{ ui.name[language] }}</span></h1>
        <p class="headline">{{ ui.headline[language] }}</p>
        <div class="actions">
          <a class="btn primary" href="#products">{{ ui.seeWork[language] }}</a>
          <a class="btn" href="#contact">{{ ui.connect[language] }}</a>
        </div>
        <TerminalCard />
      </div>
      <div class="hero-visual" v-tilt>
        <div class="orbit" aria-hidden="true"></div>
        <figure class="glass frame">
          <img src="/img/maruf-960.webp" srcset="/img/maruf-480.webp 480w, /img/maruf-960.webp 960w"
            sizes="(max-width: 900px) 80vw, 420px" width="960" height="1200" fetchpriority="high" :alt="ui.name[language]">
        </figure>
        <span v-for="(f, i) in floats" :key="f" class="float glass" :class="'f' + i" dir="ltr">{{ f }}</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage'
import { vTilt } from '../composables/useTilt'
import { ui } from '../content/profile.js'
import CircuitCanvas from './CircuitCanvas.vue'
import TerminalCard from './TerminalCard.vue'

const { language } = useLanguage()
const floats = ['<AI agents />', 'ERP · CRM · POS', 'deploy ✓']
</script>
