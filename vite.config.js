import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
import { visible } from './src/content/articles.js'

// which article sections the menu may link to
const shown = visible(process.env.DRAFTS === '1')
const SECTIONS = ['blog', 'case-studies'].filter(id => shown.some(a => a.section === id))

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [vue()],
  define: { __SECTIONS__: JSON.stringify(SECTIONS) },
  build: isSsrBuild
    ? { copyPublicDir: false }
    : {
        rollupOptions: {
          input: {
            main: resolve(__dirname, 'index.html'),
            admin: resolve(__dirname, 'admin.html'),
            play: resolve(__dirname, 'play.html'),
          },
        },
      },
}))
