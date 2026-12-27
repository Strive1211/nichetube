import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  future: { compatibilityVersion: 3 },
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  app: { head: { title: 'NicheTube', meta: [{ name: 'description', content: 'How peak is your feed?' }] } },
  nitro: { preset: 'node-server' }
})
