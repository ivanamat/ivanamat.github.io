// Datos comunes a todas las webs del dominio ivanamat.github.io (portada, /macos/ y futuras). Cualquier
// web nueva usa los mismos idiomas, la misma analítica, el mismo consentimiento y la misma cabecera.
// Copia literal de ivanamat/ivanamat.github.io (src/.vitepress/domain.mts): mantener sincronizadas (H-33).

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
export const DEFAULT_LANG: LangCode = 'en'

/** Webs del dominio: ruta base de cada una. */
export const SITES = { home: '/', macos: '/macos/' } as const

/** Textos del menú principal (NAV), en los seis idiomas. */
export const NAV_TEXT: Record<LangCode, { home: string; posts: string; macos: string }> = {
  es: { home: 'Inicio', posts: 'Publicaciones', macos: 'Apps para macOS' },
  en: { home: 'Home', posts: 'Posts', macos: 'macOS apps' },
  fr: { home: 'Accueil', posts: 'Publications', macos: 'Apps pour macOS' },
  de: { home: 'Startseite', posts: 'Beiträge', macos: 'Apps für macOS' },
  pt: { home: 'Início', posts: 'Publicações', macos: 'Apps para macOS' },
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
  { key: 'macos', site: 'macos', path: '' },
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
    // En su propia web, «Inicio» solo se marca en la portada del idioma; el resto, en toda su sección.
    const own = NAV.filter((n) => n.site === current)
    const activeMatch = own.length > 1 && item.path === '' ? `^/${code}/$` : `^/${code}/${item.path}`
    return { text, link, activeMatch }
  })
}

/** Claves de localStorage compartidas por todo el dominio (mismo origen). */
export const STORAGE = { consent: 'hub-consent', lang: 'hub-lang' } as const

/** Script de la raíz de cada web: idioma guardado > idioma del navegador > inglés. */
export function languageRedirectScript(): string {
  return `(function(){var s=${JSON.stringify(LANG_CODES)},l;try{l=localStorage.getItem('${STORAGE.lang}')}catch(e){}` +
    `if(s.indexOf(l)<0){var p=navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||''],` +
    `f=String(p[0]||'').toLowerCase().slice(0,2);l=s.indexOf(f)>=0?f:'${DEFAULT_LANG}'}location.replace(l+'/'+location.search+location.hash)})()`
}
