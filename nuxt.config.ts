import vueJsx from '@vitejs/plugin-vue-jsx'
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
    modules: ['@nuxtjs/tailwindcss'], 
    css: ['./app/assets/css/main.css'],
    vite: {
    plugins: [vueJsx()],
  },
})
