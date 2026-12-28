<template>
  <GameModal ref="ticTacToe" />
  <TugOfWarGame ref="tugOfWar" />
  <header class="play-head">
    <a :href="language === 'ar' ? '/ar' : '/'">{{ language === 'en' ? 'Back to portfolio' : 'العودة إلى الموقع' }}</a>
    <div>
      <button type="button" @click="setLanguage(language === 'en' ? 'ar' : 'en')">{{ language === 'en' ? 'العربية' : 'English' }}</button>
      <button v-for="e in extras" :key="e.id" type="button" :aria-pressed="!!shown[e.id]" @click="shown[e.id] = !shown[e.id]">{{ e[language] }}</button>
    </div>
  </header>
  <main>
    <h1>{{ language === 'en' ? 'Take a break' : 'خذ استراحة' }}</h1>
    <ClockWidget />
    <PlayZone @open-game="ticTacToe.open()" @open-tug-of-war="tugOfWar.open()" />
  </main>
  <UFOWidget v-if="shown.ufo" />
  <SnakeWidget v-if="shown.snake" />
  <DragonWidget v-if="shown.dragon" />
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useLanguage } from '../composables/useLanguage'
import ClockWidget from './ClockWidget.vue'
import PlayZone from './PlayZone.vue'
import GameModal from './GameModal.vue'
import TugOfWarGame from './TugOfWarGame.vue'
import UFOWidget from './UFOWidget.vue'
import SnakeWidget from './SnakeWidget.vue'
import DragonWidget from './DragonWidget.vue'

const { language, setLanguage } = useLanguage()
const ticTacToe = ref(null)
const tugOfWar = ref(null)
const shown = reactive({})
const extras = [
  { id: 'ufo', en: 'UFOs', ar: 'أطباق طائرة' },
  { id: 'snake', en: 'Snake', ar: 'ثعبان' },
  { id: 'dragon', en: 'Dragon', ar: 'تنين' },
]
</script>

<style scoped>
.play-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; padding: 16px 24px; position: relative; z-index: 5; }
.play-head div { display: flex; flex-wrap: wrap; gap: 8px; }
.play-head a { color: var(--primary); font-weight: 700; }
.play-head button { min-height: 36px; padding: 0 14px; border: 1px solid var(--primary); border-radius: 8px; background: transparent; color: var(--primary); font: inherit; cursor: pointer; }
.play-head button[aria-pressed='true'] { background: var(--primary); color: #fff; }
main { max-width: 900px; margin: 0 auto; padding: 24px 16px 80px; display: grid; justify-items: center; gap: 24px; text-align: center; }
main > :deep(section) { width: 100%; padding: 0; }
main :deep(.games-grid) { grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); }
</style>
