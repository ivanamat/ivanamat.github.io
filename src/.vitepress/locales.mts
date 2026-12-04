// Idiomas del sitio: el único lugar donde se registran (H-02). Para añadir uno, crea docs/<código>/ con
// las mismas páginas que los demás y añade aquí su entrada en `ui` (check-i18n lo exige).
import type { DefaultTheme, LocaleConfig } from 'vitepress'
import { loadApps, type AppData } from './apps.mts'

export interface LocaleUI {
  label: string
  lang: string
  title: string
  description: string
  home: string
  apps: string
  appPage: string
  install: string
  guide: string
  copyright: (year: number) => string
  footer: string
  privacy: string
  cookiePrefs: string
  outline: string
  prev: string
  next: string
  lastUpdated: string
  langMenu: string
  appearance: string
  toLight: string
  toDark: string
  returnToTop: string
  sidebarMenu: string
  notFoundTitle: string
  notFoundQuote: string
  notFoundLink: string
  search: DefaultTheme.LocalSearchOptions['translations']
}

export const ui: Record<string, LocaleUI> = {
  es: {
    label: 'Español',
    lang: 'es-ES',
    title: 'Apps para macOS · Iván Amat',
    description: 'Descarga, instalación y guías de uso de las apps para macOS de Iván Amat.',
    home: 'Inicio',
    apps: 'Apps',
    appPage: 'Presentación',
    install: 'Instalación',
    guide: 'Guía de uso',
    copyright: (y) => `© ${y} Iván Amat. Todos los derechos reservados.`,
    footer: 'Instaladores alojados en GitHub Releases.',
    privacy: 'Privacidad y cookies',
    cookiePrefs: 'Preferencias de cookies',
    outline: 'En esta página',
    prev: 'Anterior',
    next: 'Siguiente',
    lastUpdated: 'Actualizado',
    langMenu: 'Cambiar idioma',
    appearance: 'Apariencia',
    toLight: 'Cambiar a modo claro',
    toDark: 'Cambiar a modo oscuro',
    returnToTop: 'Volver arriba',
    sidebarMenu: 'Menú',
    notFoundTitle: 'PÁGINA NO ENCONTRADA',
    notFoundQuote: 'La página que buscas no existe o se ha movido.',
    notFoundLink: 'Ir al inicio',
    search: {
      button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar' },
      modal: {
        displayDetails: 'Mostrar detalles',
        resetButtonTitle: 'Borrar búsqueda',
        backButtonTitle: 'Cerrar búsqueda',
        noResultsText: 'Sin resultados para',
        footer: { selectText: 'seleccionar', navigateText: 'moverse', closeText: 'cerrar' },
      },
    },
  },
  en: {
    label: 'English',
    lang: 'en-US',
    title: 'macOS apps · Iván Amat',
    description: 'Downloads, installation and user guides for the macOS apps by Iván Amat.',
    home: 'Home',
    apps: 'Apps',
    appPage: 'Overview',
    install: 'Installation',
    guide: 'User guide',
    copyright: (y) => `© ${y} Iván Amat. All rights reserved.`,
    footer: 'Installers hosted on GitHub Releases.',
    privacy: 'Privacy and cookies',
    cookiePrefs: 'Cookie preferences',
    outline: 'On this page',
    prev: 'Previous',
    next: 'Next',
    lastUpdated: 'Updated',
    langMenu: 'Change language',
    appearance: 'Appearance',
    toLight: 'Switch to light theme',
    toDark: 'Switch to dark theme',
    returnToTop: 'Return to top',
    sidebarMenu: 'Menu',
    notFoundTitle: 'PAGE NOT FOUND',
    notFoundQuote: 'The page you are looking for does not exist or has moved.',
    notFoundLink: 'Go home',
    search: {
      button: { buttonText: 'Search', buttonAriaLabel: 'Search' },
      modal: {
        displayDetails: 'Show details',
        resetButtonTitle: 'Clear search',
        backButtonTitle: 'Close search',
        noResultsText: 'No results for',
        footer: { selectText: 'select', navigateText: 'navigate', closeText: 'close' },
      },
    },
  },
}

export const languages = Object.keys(ui)

function sidebar(code: string, apps: AppData[]): DefaultTheme.SidebarItem[] {
  const t = ui[code]
  return apps.map((app) => ({
    text: app.name,
    collapsed: false,
    items: [
      { text: t.appPage, link: `/${code}/apps/${app.slug}/` },
      { text: t.install, link: `/${code}/apps/${app.slug}/install` },
      { text: t.guide, link: `/${code}/apps/${app.slug}/user_guide` },
    ],
  }))
}

export function buildLocales(): LocaleConfig<DefaultTheme.Config> {
  const apps = loadApps()
  const year = new Date().getFullYear()
  return Object.fromEntries(
    languages.map((code) => {
      const t = ui[code]
      return [
        code,
        {
          label: t.label,
          lang: t.lang,
          link: `/${code}/`,
          title: t.title,
          description: t.description,
          themeConfig: {
            nav: [
              { text: t.home, link: `/${code}/` },
              { text: t.apps, link: `/${code}/apps/`, activeMatch: `^/${code}/apps/` },
            ],
            sidebar: { [`/${code}/apps/`]: sidebar(code, apps) },
            footer: {
              // El enlace de preferencias lo atiende ConsentBanner.vue (data-consent-open).
              message: `${t.footer} · <a href="/macos/${code}/privacy">${t.privacy}</a> · <a href="#cookie-preferences" data-consent-open>${t.cookiePrefs}</a>`,
              copyright: t.copyright(year),
            },
            outline: { label: t.outline, level: [2, 3] },
            docFooter: { prev: t.prev, next: t.next },
            lastUpdated: { text: t.lastUpdated, formatOptions: { dateStyle: 'medium' } },
            langMenuLabel: t.langMenu,
            darkModeSwitchLabel: t.appearance,
            lightModeSwitchTitle: t.toLight,
            darkModeSwitchTitle: t.toDark,
            returnToTopLabel: t.returnToTop,
            sidebarMenuLabel: t.sidebarMenu,
            notFound: { title: t.notFoundTitle, quote: t.notFoundQuote, linkText: t.notFoundLink, link: `/${code}/` },
          },
        },
      ]
    }),
  )
}

export const searchLocales = Object.fromEntries(languages.map((c) => [c, { translations: ui[c].search }]))
