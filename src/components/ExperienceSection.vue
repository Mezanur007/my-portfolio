<template>
  <section id="experience" class="wrap sec">
    <h2 class="sec-title"><span dir="ltr">06</span>{{ ui.headings.experience[language] }}</h2>
    <p class="prompt" dir="ltr">$ git log --graph career</p>
    <ol class="git">
      <li v-for="(job, i) in experience" :key="job.from + job.role.en + (job.org?.en ?? '')" :class="{ head: !job.to, branch: isBreak(job) }">
        <div class="glass commit">
          <p class="refs" dir="ltr">
            <code>{{ hash(job, i) }}</code>
            <span v-if="!job.to" class="ref">HEAD → main</span>
            <span v-if="isBreak(job)" class="ref alt">recharge</span>
          </p>
          <div class="commit-row">
            <h3>{{ job.role[language] }}<span v-if="job.org" class="at"> · {{ job.org[language] }}</span></h3>
            <p class="kind">{{ period(job, language) }} · {{ duration(job, language) }}</p>
          </div>
          <p v-if="job.text" class="muted">{{ job.text[language] }}</p>
          <p class="kind">{{ job.place[language] }}</p>
        </div>
      </li>
      <li class="root">
        <div class="glass commit">
          <p class="refs" dir="ltr"><code>0000001</code><span class="ref">init</span></p>
          <div class="commit-row"><h3>{{ education.degree[language] }}</h3><p class="kind"><bdi>{{ education.years }}</bdi></p></div>
          <p class="muted">{{ education.school[language] }}</p>
        </div>
      </li>
    </ol>

    <h2 id="skills" class="sec-title sub"><span dir="ltr">07</span>{{ ui.headings.skills[language] }}</h2>
    <dl class="skills">
      <div v-for="s in skills" :key="s.group.en" class="glass card">
        <dt>{{ s.group[language] }}</dt>
        <dd><span v-for="x in s.items" :key="x.en">{{ x[language] }}</span></dd>
      </div>
    </dl>
  </section>
</template>

<script setup>
import { useLanguage } from '../composables/useLanguage'
import { ui, experience, education, skills, period, duration } from '../content/profile.js'

const { language } = useLanguage()
const isBreak = job => job.role.en === 'Career break'
// a short, stable id per role, styled like a commit hash
const hash = (job, i) => [...(job.from + job.role.en + i)].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7).toString(16).padStart(8, '0').slice(-7)
</script>
