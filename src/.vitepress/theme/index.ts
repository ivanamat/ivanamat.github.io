import DefaultTheme from 'vitepress/theme-without-fonts'
import { inBrowser, useData, type Theme } from 'vitepress'
import { h, watchEffect } from 'vue'
import { languageCodes } from './strings'
import { sectionOf } from '../domain.mts'
import AppCatalog from './components/AppCatalog.vue'
import AppIcon from './components/AppIcon.vue'
import ConsentBanner from './components/ConsentBanner.vue'
import DocFooterLinks from './components/DocFooterLinks.vue'
import DownloadButton from './components/DownloadButton.vue'
import DownloadRedirect from './components/DownloadRedirect.vue'
import PostList from './components/PostList.vue'
import PostMeta from './components/PostMeta.vue'
import './brand/amat-vitepress.css'
import './brand/amat-spotlight.js'
import './custom.css'

declare global { interface Window { dataLayer?: unknown[] } }

/** Vista de página para Tag Manager en cada navegación (spec site-analytics; `site` = sección, H-39). */
function pushPageView() {
  const language = location.pathname.match(/^\/([a-z]{2})(\/|$)/)?.[1] ?? 'x-default'
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: 'hub_page_view', page_location: location.href, page_path: location.pathname, page_title: document.title, language, site: sectionOf(location.pathname) })
}

export default {
  extends: DefaultTheme,
  // Aviso de cookies en todas las páginas y pie mínimo en las que tienen barra lateral.
  Layout: () => h(DefaultTheme.Layout, null, { 'layout-bottom': () => h(ConsentBanner), 'doc-after': () => h(DocFooterLinks) }),
  setup() {
    // Recuerda el último idioma visitado (selector de idioma incluido) para la redirección de la raíz.
    const { localeIndex } = useData()
    watchEffect(() => {
      if (inBrowser && languageCodes.includes(localeIndex.value)) {
        try { localStorage.setItem('hub-lang', localeIndex.value) } catch {}
      }
    })
  },
  enhanceApp({ app, router }) {
    app.component('AppCatalog', AppCatalog)
    app.component('AppIcon', AppIcon)
    app.component('DownloadButton', DownloadButton)
    app.component('DownloadRedirect', DownloadRedirect)
    app.component('PostList', PostList)
    app.component('PostMeta', PostMeta)
    if (inBrowser) {
      // El título se actualiza tras el cambio de ruta: se espera a la siguiente pintura.
      const previous = router.onAfterRouteChange
      router.onAfterRouteChange = async (to) => {
        await previous?.(to)
        requestAnimationFrame(() => setTimeout(pushPageView, 0))
      }
    }
  },
} satisfies Theme
