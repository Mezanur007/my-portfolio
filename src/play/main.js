import { createApp } from 'vue'
import PlayApp from './PlayApp.vue'
import './play.css'

document.documentElement.classList.toggle('dark', localStorage.getItem('theme') === 'dark')
createApp(PlayApp).mount('#app')
