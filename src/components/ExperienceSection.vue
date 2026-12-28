<template>
  <section id="experience" class="wrap block">
    <h2>{{ ui.headings.experience[language] }}</h2>
    <ol class="rows">
      <li v-for="job in experience" :key="job.from + job.role.en + (job.org?.en ?? '')">
        <p class="meta">{{ period(job, language) }}<br>{{ duration(job, language) }}</p>
        <div>
          <h3>{{ job.role[language] }}</h3>
          <p v-if="job.org" class="org">{{ job.org[language] }}</p>
          <p v-if="job.text">{{ job.text[language] }}</p>
          <p class="meta">{{ job.place[language] }}</p>
        </div>
      </li>
    </ol>
  </section>

  <section id="education" class="wrap block">
    <h2>{{ ui.headings.education[language] }}</h2>
    <ul class="rows">
      <li>
        <p class="meta"><bdi>{{ education.years }}</bdi></p>
        <div>
          <h3>{{ education.degree[language] }}</h3>
          <p>{{ education.school[language] }}</p>
        </div>
      </li>
    </ul>
  </section>

  <section id="skills" class="wrap block">
    <h2>{{ ui.headings.skills[language] }}</h2>
    <dl class="skills">
      <div v-for="s in skills" :key="s.group.en">
        <dt>{{ s.group[language] }}</dt>
        <dd><span v-for="i in s.items" :key="i.en">{{ i[language] }}</span></dd>
      </div>
    </dl>
  </section>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage'
import { ui, experience, education, skills, period, duration } from '../content/profile.js'

const { language } = useLanguage()
</script>
