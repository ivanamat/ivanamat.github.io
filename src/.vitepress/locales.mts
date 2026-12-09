// Idiomas del sitio: el único lugar donde se registran (H-02, H-27). Para añadir uno, crea docs/<código>/ con
// las mismas páginas que los demás y añade aquí su entrada en `ui` (check-i18n lo exige).
import type { DefaultTheme, LocaleConfig } from 'vitepress'
import { loadApps, type AppData } from './apps.mts'
import { resolve } from 'node:path'
import { navItems, NAV_TEXT, type LangCode } from './domain.mts'
import { loadPosts } from './posts.mts'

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
    title: 'Iván Amat · Software para macOS',
    description: "Iván Amat desarrolla apps nativas para macOS y las comparte: descargas, instalación y guías de uso en seis idiomas.",
    home: 'Inicio',
    apps: 'Todas las aplicaciones',
    appPage: 'Presentación',
    install: 'Instalación',
    guide: 'Guía de uso',
    copyright: (y) => `© ${y} Iván Amat. Todos los derechos reservados.`,
    footer: "Software para macOS de Iván Amat.",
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
    title: 'Iván Amat · Software for macOS',
    description: "Iván Amat builds native macOS apps and shares them: downloads, installation steps and user guides in six languages.",
    home: 'Home',
    apps: 'All apps',
    appPage: 'Overview',
    install: 'Installation',
    guide: 'User guide',
    copyright: (y) => `© ${y} Iván Amat. All rights reserved.`,
    footer: "Software for macOS by Iván Amat.",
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
  fr: {
    label: 'Français',
    lang: 'fr-FR',
    title: 'Iván Amat · Logiciels pour macOS',
    description: "Iván Amat développe des apps natives pour macOS et les partage : téléchargements, installation et guides d’utilisation en six langues.",
    home: 'Accueil',
    apps: 'Toutes les applications',
    appPage: 'Présentation',
    install: 'Installation',
    guide: 'Guide d’utilisation',
    copyright: (y) => `© ${y} Iván Amat. Tous droits réservés.`,
    footer: "Logiciels pour macOS d’Iván Amat.",
    privacy: 'Confidentialité et cookies',
    cookiePrefs: 'Préférences de cookies',
    outline: 'Sur cette page',
    prev: 'Précédent',
    next: 'Suivant',
    lastUpdated: 'Mis à jour',
    langMenu: 'Changer de langue',
    appearance: 'Apparence',
    toLight: 'Passer en mode clair',
    toDark: 'Passer en mode sombre',
    returnToTop: 'Retour en haut',
    sidebarMenu: 'Menu',
    notFoundTitle: 'PAGE INTROUVABLE',
    notFoundQuote: 'La page que vous cherchez n’existe pas ou a été déplacée.',
    notFoundLink: 'Retour à l’accueil',
    search: {
      button: { buttonText: 'Rechercher', buttonAriaLabel: 'Rechercher' },
      modal: {
        displayDetails: 'Afficher les détails',
        resetButtonTitle: 'Effacer la recherche',
        backButtonTitle: 'Fermer la recherche',
        noResultsText: 'Aucun résultat pour',
        footer: { selectText: 'sélectionner', navigateText: 'naviguer', closeText: 'fermer' },
      },
    },
  },
  de: {
    label: 'Deutsch',
    lang: 'de-DE',
    title: 'Iván Amat · Software für macOS',
    description: "Iván Amat entwickelt native macOS-Apps und teilt sie: Downloads, Installationsanleitungen und Benutzerhandbücher in sechs Sprachen.",
    home: 'Startseite',
    apps: 'Alle Anwendungen',
    appPage: 'Übersicht',
    install: 'Installation',
    guide: 'Benutzerhandbuch',
    copyright: (y) => `© ${y} Iván Amat. Alle Rechte vorbehalten.`,
    footer: "Software für macOS von Iván Amat.",
    privacy: 'Datenschutz und Cookies',
    cookiePrefs: 'Cookie-Einstellungen',
    outline: 'Auf dieser Seite',
    prev: 'Zurück',
    next: 'Weiter',
    lastUpdated: 'Aktualisiert',
    langMenu: 'Sprache ändern',
    appearance: 'Erscheinungsbild',
    toLight: 'Zum hellen Modus wechseln',
    toDark: 'Zum dunklen Modus wechseln',
    returnToTop: 'Nach oben',
    sidebarMenu: 'Menü',
    notFoundTitle: 'SEITE NICHT GEFUNDEN',
    notFoundQuote: 'Die gesuchte Seite existiert nicht oder wurde verschoben.',
    notFoundLink: 'Zur Startseite',
    search: {
      button: { buttonText: 'Suchen', buttonAriaLabel: 'Suchen' },
      modal: {
        displayDetails: 'Details anzeigen',
        resetButtonTitle: 'Suche löschen',
        backButtonTitle: 'Suche schließen',
        noResultsText: 'Keine Ergebnisse für',
        footer: { selectText: 'auswählen', navigateText: 'navigieren', closeText: 'schließen' },
      },
    },
  },
  pt: {
    label: 'Português (Brasil)',
    lang: 'pt-BR',
    title: 'Iván Amat · Software para macOS',
    description: "Iván Amat desenvolve apps nativos para macOS e os compartilha: downloads, instalação e guias de uso em seis idiomas.",
    home: 'Início',
    apps: 'Todos os aplicativos',
    appPage: 'Apresentação',
    install: 'Instalação',
    guide: 'Guia de uso',
    copyright: (y) => `© ${y} Iván Amat. Todos os direitos reservados.`,
    footer: "Software para macOS de Iván Amat.",
    privacy: 'Privacidade e cookies',
    cookiePrefs: 'Preferências de cookies',
    outline: 'Nesta página',
    prev: 'Anterior',
    next: 'Próximo',
    lastUpdated: 'Atualizado',
    langMenu: 'Mudar idioma',
    appearance: 'Aparência',
    toLight: 'Mudar para o modo claro',
    toDark: 'Mudar para o modo escuro',
    returnToTop: 'Voltar ao topo',
    sidebarMenu: 'Menu',
    notFoundTitle: 'PÁGINA NÃO ENCONTRADA',
    notFoundQuote: 'A página que você procura não existe ou foi movida.',
    notFoundLink: 'Ir para o início',
    search: {
      button: { buttonText: 'Buscar', buttonAriaLabel: 'Buscar' },
      modal: {
        displayDetails: 'Mostrar detalhes',
        resetButtonTitle: 'Limpar busca',
        backButtonTitle: 'Fechar busca',
        noResultsText: 'Nenhum resultado para',
        footer: { selectText: 'selecionar', navigateText: 'navegar', closeText: 'fechar' },
      },
    },
  },
  zh: {
    label: '简体中文',
    lang: 'zh-Hans',
    title: 'Iván Amat · macOS 软件',
    description: "Iván Amat 开发原生 macOS 应用并免费分享：提供下载、安装说明和使用指南，支持六种语言，并随每个版本持续更新。",
    home: '首页',
    apps: '所有应用',
    appPage: '概览',
    install: '安装',
    guide: '使用指南',
    copyright: (y) => `© ${y} Iván Amat。保留所有权利。`,
    footer: "Iván Amat 的 macOS 软件。",
    privacy: '隐私与 Cookie',
    cookiePrefs: 'Cookie 偏好设置',
    outline: '本页内容',
    prev: '上一页',
    next: '下一页',
    lastUpdated: '更新于',
    langMenu: '更改语言',
    appearance: '外观',
    toLight: '切换到浅色模式',
    toDark: '切换到深色模式',
    returnToTop: '返回顶部',
    sidebarMenu: '菜单',
    notFoundTitle: '页面未找到',
    notFoundQuote: '你要找的页面不存在或已被移动。',
    notFoundLink: '返回首页',
    search: {
      button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
      modal: {
        displayDetails: '显示详细信息',
        resetButtonTitle: '清除搜索',
        backButtonTitle: '关闭搜索',
        noResultsText: '没有结果：',
        footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
      },
    },
  },
}

export const languages = Object.keys(ui)

function sidebar(code: string, apps: AppData[]): DefaultTheme.SidebarItem[] {
  const t = ui[code]
  // «Todas las aplicaciones» (el catálogo, /<idioma>/apps/all) arriba del todo, encima de las apps
  // (catalog-site, H-35). La portada de las apps (/<idioma>/apps/) es la del menú principal.
  return [{ text: t.apps, link: `/${code}/apps/all` }, ...apps.map((app) => ({
    text: app.name,
    collapsed: false,
    items: [
      { text: t.appPage, link: `/${code}/apps/${app.slug}/` },
      { text: t.install, link: `/${code}/apps/${app.slug}/install` },
      { text: t.guide, link: `/${code}/apps/${app.slug}/user_guide` },
    ],
  }))]
}

// Barra lateral de las publicaciones (H-49): todas las del idioma, de la más reciente a la más antigua,
// bajo «Publicaciones», que enlaza al listado. El listado (/<idioma>/posts/) no la muestra (sidebar: false).
function postsSidebar(code: string): DefaultTheme.SidebarItem[] {
  const posts = loadPosts(resolve(import.meta.dirname, '../docs'), code)
  return [{
    text: NAV_TEXT[code as LangCode].posts,
    link: `/${code}/posts/`,
    items: posts.map((post) => ({ text: post.title, link: `/${code}/posts/${post.slug}` })),
  }]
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
            // Menú principal del dominio (H-35): sale de NAV en domain.mts, igual en todas las webs.
            nav: navItems(code as LangCode, 'home'),
            sidebar: { [`/${code}/apps/`]: sidebar(code, apps), [`/${code}/posts/`]: postsSidebar(code) },
            footer: {
              // El enlace de preferencias lo atiende ConsentBanner.vue (data-consent-open).
              message: `${t.footer} · <a href="/${code}/privacy">${t.privacy}</a> · <a href="#cookie-preferences" data-consent-open>${t.cookiePrefs}</a>`,
              copyright: t.copyright(year),
            },
            outline: { label: t.outline, level: [2, 3] },
            docFooter: { prev: t.prev, next: t.next },
            lastUpdated: { text: t.lastUpdated, formatOptions: { dateStyle: 'medium', forceLocale: true } },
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
