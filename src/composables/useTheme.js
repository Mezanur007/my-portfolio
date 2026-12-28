import { ref } from 'vue'

// The first paint is handled by the inline script in index.html.
const isDark = ref(typeof document !== 'undefined' && document.documentElement.classList.contains('dark'))

export function useTheme() {
  function toggleTheme() {
    isDark.value = !isDark.value
    document.documentElement.classList.toggle('dark', isDark.value)
    localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
  }
  return { isDark, toggleTheme }
}
