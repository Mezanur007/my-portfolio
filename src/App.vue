<template>
  <a class="skip" href="#main">{{ ui.skip[language] }}</a>
  <NavBar @command="menu.open()" />
  <CommandMenu ref="menu" />
  <main id="main">
    <HeroSection />
    <AboutSection />
    <StackSection />
    <ProductsSection />
    <WorkSection />
    <WritingSection />
    <LifeSection />
    <ExperienceSection />
    <FaqSection />
  </main>
  <ContactSection />
</template>

<script setup>
import { ref } from 'vue'
import { useLanguage } from './composables/useLanguage'
import { ui } from './content/profile.js'
import CommandMenu from './components/CommandMenu.vue'
import StackSection from './components/StackSection.vue'
import LifeSection from './components/LifeSection.vue'
import FaqSection from './components/FaqSection.vue'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import ProductsSection from './components/ProductsSection.vue'
import WorkSection from './components/WorkSection.vue'
import WritingSection from './components/WritingSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import ContactSection from './components/ContactSection.vue'

const { language } = useLanguage()
const menu = ref(null)
</script>
