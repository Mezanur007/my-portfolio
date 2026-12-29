<template>
  <dialog ref="box" class="cmdk glass" @click="e => e.target === box && box.close()">
    <input ref="field" v-model="q" :placeholder="tech.command[language]" :aria-label="tech.command[language]"
      @keydown.down.prevent="move(1)" @keydown.up.prevent="move(-1)" @keydown.enter.prevent="go(found[at])">
    <ul>
      <li v-for="(it, i) in found" :key="it.href">
        <button type="button" :class="{ on: i === at }" @pointerenter="at = i" @click="go(it)">{{ it.label }}<code dir="ltr">{{ it.hint }}</code></button>
      </li>
    </ul>
  </dialog>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import { useLanguage } from '../composables/useLanguage'
import { ui, tech, links, cv, products } from '../content/profile.js'
import { life } from '../content/life.js'

const { language } = useLanguage()
const box = ref(null), field = ref(null), q = ref(''), at = ref(0)

const items = computed(() => [
  ...Object.entries(ui.nav).map(([id, l]) => ({ label: l[language.value], href: '#' + id, hint: '#' + id })),
  ...products.filter(p => p.url).map(p => ({ label: p.name, href: p.url, hint: new URL(p.url).host })),
  { label: ui.downloadCv[language.value], href: cv, hint: 'pdf' },
  { label: ui.email[language.value], href: 'mailto:' + links.email, hint: links.email },
  { label: 'LinkedIn', href: links.linkedin, hint: 'linkedin.com' },
  { label: 'GitHub', href: links.github, hint: 'github.com' },
  { label: life.title[language.value], href: (language.value === 'ar' ? '/ar' : '') + '/life/', hint: '/life' },
  { label: ui.play[language.value], href: '/play', hint: '/play' },
])
const found = computed(() => items.value.filter(i => (i.label + i.hint).toLowerCase().includes(q.value.toLowerCase())))
watch(q, () => { at.value = 0 })

const open = () => { q.value = ''; box.value.showModal(); field.value.focus() }
const move = d => { at.value = (at.value + d + found.value.length) % (found.value.length || 1) }
function go(it) {
  if (!it) return
  box.value.close()
  if (it.href.startsWith('http')) window.open(it.href, '_blank', 'noopener')
  else location.href = it.href
}
const key = e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); box.value.open ? box.value.close() : open() } }
onMounted(() => addEventListener('keydown', key))
onUnmounted(() => removeEventListener('keydown', key))
defineExpose({ open })
</script>
