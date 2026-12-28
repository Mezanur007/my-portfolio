<template>
  <a class="skip" href="#main">{{ ui.skip[language] }}</a>
  <NavBar />
  <main id="main">
    <HeroSection />
    <AboutSection />
    <ProductsSection />
    <WorkSection />
    <WritingSection />
    <ExperienceSection />
  </main>
  <ContactSection />
</template>

<script setup>
import { useLanguage } from './composables/useLanguage'
import { ui } from './content/profile.js'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import ProductsSection from './components/ProductsSection.vue'
import WorkSection from './components/WorkSection.vue'
import WritingSection from './components/WritingSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import ContactSection from './components/ContactSection.vue'

const { language } = useLanguage()
</script>
