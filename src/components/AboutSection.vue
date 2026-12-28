<template>
  <section id="about" class="wrap block">
    <h2>{{ ui.headings.about[language] }}</h2>
    <div>
      <p v-for="p in about" :key="p.en" class="lead">{{ p[language] }}</p>
      <div class="figures">
      <dl>
        <div v-for="f in company.figures" :key="f.value">
          <dt>{{ f.label[language] }}</dt>
          <dd><bdi>{{ f.value }}</bdi></dd>
        </div>
      </dl>
        <p>{{ company.label[language] }}</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage'
import { ui, about, company } from '../content/profile.js'

const { language } = useLanguage()
</script>
