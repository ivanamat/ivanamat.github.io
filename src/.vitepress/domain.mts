// Datos comunes del dominio ivanamat.github.io: idiomas, menú principal, preferencias y redirección por
// idioma. Desde H-36 todo el dominio es un solo sitio (este repo); si algún día se publica otra web en
// el dominio, copia este archivo tal cual para que comparta idiomas, menú y preferencias (H-33, H-35).

export const ORIGIN = 'https://ivanamat.github.io'

/** Idiomas del dominio, en el orden del selector. `code` es la carpeta y la URL. */
export const LANGUAGES = [
  { code: 'es', label: 'Español', lang: 'es-ES', hreflang: 'es', og: 'es_ES' },
  { code: 'en', label: 'English', lang: 'en-US', hreflang: 'en', og: 'en_US' },
  { code: 'fr', label: 'Français', lang: 'fr-FR', hreflang: 'fr', og: 'fr_FR' },
  { code: 'de', label: 'Deutsch', lang: 'de-DE', hreflang: 'de', og: 'de_DE' },
  { code: 'pt', label: 'Português (Brasil)', lang: 'pt-BR', hreflang: 'pt-BR', og: 'pt_BR' },
  { code: 'zh', label: '简体中文', lang: 'zh-Hans', hreflang: 'zh-Hans', og: 'zh_CN' },
] as const

export type LangCode = (typeof LANGUAGES)[number]['code']
export const LANG_CODES = LANGUAGES.map((l) => l.code) as LangCode[]
export const DEFAULT_LANG: LangCode = 'es'

/** Webs del dominio: ruta base de cada una (hoy, una sola en la raíz; H-36). */
export const SITES = { home: '/' } as const

/** Textos del menú principal (NAV), en los seis idiomas. */
export const NAV_TEXT: Record<LangCode, { home: string; posts: string; macos: string }> = {
  es: { home: 'Inicio', posts: 'Publicaciones', macos: 'Aplicaciones para macOS' },
  en: { home: 'Home', posts: 'Posts', macos: 'macOS apps' },
  fr: { home: 'Accueil', posts: 'Publications', macos: 'Applications pour macOS' },
  de: { home: 'Startseite', posts: 'Beiträge', macos: 'Anwendungen für macOS' },
  pt: { home: 'Início', posts: 'Publicações', macos: 'Aplicativos para macOS' },
  zh: { home: '首页', posts: '文章', macos: 'macOS 应用' },
}

/**
 * Menú principal del dominio (H-35): el mismo, en el mismo orden, en todas las webs bajo
 * ivanamat.github.io. Un elemento nuevo se añade aquí y se copia este archivo a todos los repos del
 * dominio; ninguna web añade elementos propios a la cabecera (lo propio va en su barra lateral).
 */
export const NAV = [
  { key: 'home', site: 'home', path: '' },
  { key: 'posts', site: 'home', path: 'posts/' },
  { key: 'macos', site: 'home', path: 'apps/' },
] as const satisfies readonly { key: keyof (typeof NAV_TEXT)['es']; site: keyof typeof SITES; path: string }[]

export interface NavLink { text: string; link: string; activeMatch?: string; target?: string; rel?: string }

/**
 * Cabecera de la web `current` en el idioma `code`: enlaces relativos (a la base de la web) para sus
 * propias páginas y absolutos, en la misma pestaña, para las de otras webs.
 */
export function navItems(code: LangCode, current: keyof typeof SITES): NavLink[] {
  return NAV.map((item) => {
    const text = NAV_TEXT[code][item.key]
    if (item.site !== current) return { text, link: `${ORIGIN}${SITES[item.site]}${code}/${item.path}`, target: '_self', rel: '' }
    const link = `/${code}/${item.path}`
    // «Inicio» solo se marca en el inicio del idioma; el resto, en toda su sección.
    const activeMatch = item.path === '' ? `^/${code}/$` : `^/${code}/${item.path}`
    return { text, link, activeMatch }
  })
}

/**
 * Sección de una ruta para la analítica (H-39): la primera parte tras el idioma, o «home» en el inicio.
 * «/es/apps/x/install» → «apps»; «/zh/» → «home»; «/es/privacy» → «privacy».
 */
export function sectionOf(pathname: string): string {
  const m = pathname.match(/^\/(?:[a-z]{2}(?:\/|$))?([^/]*)/)
  return (m?.[1] ?? '').replace(/\.html$/, '') || 'home'
}

/** Claves de localStorage compartidas por todo el dominio (mismo origen). */
export const STORAGE = { consent: 'hub-consent', lang: 'hub-lang' } as const

/** Script de la raíz de cada web: idioma guardado > idioma del navegador > español. */
export function languageRedirectScript(): string {
  return `(function(){var s=${JSON.stringify(LANG_CODES)},l;try{l=localStorage.getItem('${STORAGE.lang}')}catch(e){}` +
    `if(s.indexOf(l)<0){var p=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||''],` +
    `f=String(p[0]||'').toLowerCase().slice(0,2);l=s.indexOf(f)>=0?f:'${DEFAULT_LANG}'}location.replace(l+'/'+location.search+location.hash)})()`
}
