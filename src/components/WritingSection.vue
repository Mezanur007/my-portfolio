<template>
  <section id="writing" class="wrap block">
    <h2>{{ ui.headings.writing[language] }}</h2>
    <div>
      <ul class="posts">
        <li v-for="p in posts" :key="p.url">
          <a :href="p.url" target="_blank" rel="noopener">
            <h3>{{ p.title[language] }}</h3>
            <p>{{ p.text[language] }}</p>
            <span>{{ ui.readPost[language] }}</span>
          </a>
        </li>
      </ul>
      <a class="btn" :href="links.linkedin" target="_blank" rel="noopener">{{ ui.follow[language] }}</a>
    </div>
  </section>

  <section id="open-source" class="wrap block">
    <h2>{{ ui.headings.openSource[language] }}</h2>
    <ul class="rows">
      <li v-for="o in openSource" :key="o.url">
        <a :href="o.url" target="_blank" rel="noopener"><bdi>{{ o.name }}</bdi></a>
        <p>{{ o.text[language] }}</p>
      </li>
    </ul>
  </section>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage'
import { ui, posts, openSource, links } from '../content/profile.js'

const { language } = useLanguage()
</script>
