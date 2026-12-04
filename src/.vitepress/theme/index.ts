import DefaultTheme from 'vitepress/theme-without-fonts'
import { inBrowser, useData, type Theme } from 'vitepress'
import { watchEffect } from 'vue'
import AppCatalog from './components/AppCatalog.vue'
import AppIcon from './components/AppIcon.vue'
import DownloadButton from './components/DownloadButton.vue'
import DownloadRedirect from './components/DownloadRedirect.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  setup() {
    // Recuerda el último idioma visitado (selector de idioma incluido) para la redirección de la raíz.
    const { localeIndex } = useData()
    watchEffect(() => {
      if (inBrowser && ['es', 'en'].includes(localeIndex.value)) {
        try { localStorage.setItem('hub-lang', localeIndex.value) } catch {}
      }
    })
  },
  enhanceApp({ app }) {
    app.component('AppCatalog', AppCatalog)
    app.component('AppIcon', AppIcon)
    app.component('DownloadButton', DownloadButton)
    app.component('DownloadRedirect', DownloadRedirect)
  },
} satisfies Theme
