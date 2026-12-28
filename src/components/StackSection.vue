<template>
  <section id="stack" class="wrap sec">
    <h2 class="sec-title"><span dir="ltr">01</span>{{ tech.stackTitle[language] }}</h2>
    <div class="stack">
      <div class="iso" dir="ltr" aria-hidden="true">
        <div class="iso-space">
          <div v-for="(l, i) in stack" :key="l.id" class="slab" :class="{ on: active === i }" :style="{ '--z': (stack.length - 1 - i) * 62 + 'px' }" @click="pick(i)" @pointerenter="pick(i)">
            <span>{{ l.id }}</span>
            <em v-for="n in 6" :key="n"></em>
          </div>
          <b v-for="n in 4" :key="n" class="packet" :class="'p' + n"></b>
        </div>
      </div>
      <ul class="layers">
        <li v-for="(l, i) in stack" :key="l.id">
          <button type="button" class="layer" :class="{ on: active === i }" :aria-expanded="active === i" @click="pick(i)">
            <span class="layer-name">{{ l.name[language] }}</span>
            <span class="layer-body">
              <span class="layer-text">{{ l.text[language] }}</span>
              <span class="tags" dir="ltr"><i v-for="x in l.tech" :key="x">{{ x }}</i></span>
            </span>
          </button>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useLanguage } from '../composables/useLanguage'
import { tech, stack } from '../content/profile.js'

const { language } = useLanguage()
const active = ref(0)
let timer = 0
// walks through the layers until the visitor picks one
const pick = i => { clearInterval(timer); active.value = i }
onMounted(() => {
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => { active.value = (active.value + 1) % stack.length }, 2800)
})
onUnmounted(() => clearInterval(timer))
</script>
