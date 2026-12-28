<template>
  <div class="term glass" dir="ltr">
    <div class="term-bar"><i></i><i></i><i></i><span>maruf@b-it: ~</span></div>
    <div ref="out" class="term-out" aria-live="polite">
      <template v-for="(l, i) in lines" :key="i">
        <p v-if="l.cmd" class="cmd"><b>$</b> {{ l.cmd }}</p>
        <p v-else dir="auto">{{ l.out }}</p>
      </template>
    </div>
    <form class="term-in" @submit.prevent="run(input)">
      <b>$</b>
      <input v-model="input" :aria-label="tech.terminalHint[language]" :placeholder="tech.terminalHint[language]" autocomplete="off" autocapitalize="off" spellcheck="false">
    </form>
    <div class="term-keys">
      <button v-for="c in ['whoami', 'products', 'stack', 'contact']" :key="c" type="button" @click="run(c)">{{ c }}</button>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'
import { useLanguage } from '../composables/useLanguage'
import { ui, tech, products, stack, links } from '../content/profile.js'

const { language } = useLanguage()
const input = ref(''), out = ref(null), lines = ref([])

const commands = {
  whoami: () => [ui.name[language.value], ui.role[language.value]],
  products: () => products.map(p => `${p.name}  ·  ${p.kind[language.value]}`),
  stack: () => stack.map(s => `${s.name[language.value]}: ${s.tech.join(', ')}`),
  contact: () => [links.email, links.linkedin],
  help: () => ['whoami  products  stack  contact  play  clear'],
}

function run(raw) {
  const c = raw.trim().toLowerCase()
  input.value = ''
  if (!c) return
  if (c === 'clear') { lines.value = []; return }
  if (c === 'play') { location.href = '/play'; return }
  const result = Object.hasOwn(commands, c) ? commands[c]() : [`command not found: ${c} (try help)`]
  lines.value.push({ cmd: c }, ...result.map(o => ({ out: o })))
  nextTick(() => { if (out.value) out.value.scrollTop = out.value.scrollHeight })
}

watch(language, () => { lines.value = []; run('whoami') }, { immediate: true })
</script>
