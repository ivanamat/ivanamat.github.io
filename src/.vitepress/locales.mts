// Idiomas del sitio: el único lugar donde se registran (H-02, H-27). Para añadir uno, crea docs/<código>/ con
// las mismas páginas que los demás y añade aquí su entrada en `ui` (check-i18n lo exige).
import type { DefaultTheme, LocaleConfig } from 'vitepress'
import { loadApps, type AppData } from './apps.mts'
import { NAV_TEXT, ORIGIN, type LangCode } from './domain.mts'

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
  fr: {
    label: 'Français',
    lang: 'fr-FR',
    title: 'Apps pour macOS · Iván Amat',
    description: 'Téléchargement, installation et guides d’utilisation des apps pour macOS d’Iván Amat.',
    home: 'Accueil',
    apps: 'Apps',
    appPage: 'Présentation',
    install: 'Installation',
    guide: 'Guide d’utilisation',
    copyright: (y) => `© ${y} Iván Amat. Tous droits réservés.`,
    footer: 'Installeurs hébergés sur GitHub Releases.',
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
    title: 'Apps für macOS · Iván Amat',
    description: 'Download, Installation und Benutzerhandbücher der macOS-Apps von Iván Amat.',
    home: 'Startseite',
    apps: 'Apps',
    appPage: 'Übersicht',
    install: 'Installation',
    guide: 'Benutzerhandbuch',
    copyright: (y) => `© ${y} Iván Amat. Alle Rechte vorbehalten.`,
    footer: 'Installationsprogramme auf GitHub Releases.',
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
    title: 'Apps para macOS · Iván Amat',
    description: 'Download, instalação e guias de uso dos apps para macOS de Iván Amat.',
    home: 'Início',
    apps: 'Apps',
    appPage: 'Apresentação',
    install: 'Instalação',
    guide: 'Guia de uso',
    copyright: (y) => `© ${y} Iván Amat. Todos os direitos reservados.`,
    footer: 'Instaladores hospedados no GitHub Releases.',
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
    title: 'macOS 应用 · Iván Amat',
    description: 'Iván Amat 的 macOS 应用：下载、安装和使用指南。',
    home: '首页',
    apps: '应用',
    appPage: '概览',
    install: '安装',
    guide: '使用指南',
    copyright: (y) => `© ${y} Iván Amat。保留所有权利。`,
    footer: '安装包托管于 GitHub Releases。',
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
            // Cabecera común del dominio (domain-integration, H-33, H-34): portada, publicaciones, este hub y su catálogo.
            nav: [
              { text: NAV_TEXT[code as LangCode].home, link: `${ORIGIN}/${code}/`, target: '_self', rel: '' },
              { text: NAV_TEXT[code as LangCode].posts, link: `${ORIGIN}/${code}/posts/`, target: '_self', rel: '' },
              { text: NAV_TEXT[code as LangCode].macos, link: `/${code}/`, activeMatch: `^/${code}/$` },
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
