// Metadatos SEO por página (spec site-seo, decisiones H-22 y H-37): canonical, hreflang, Open Graph,
// Twitter y JSON-LD (WebSite y Person en el inicio, SoftwareApplication en las apps, BlogPosting en las
// publicaciones). Funciones puras: config.mts las llama desde transformPageData y el sitemap, y los
// tests las usan directamente.
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import type { AppData } from './apps.mts'
import type { HeadConfig } from 'vitepress'
import { NAV_TEXT, ORIGIN, type LangCode } from './domain.mts'
import { isPostPath } from './posts.mts'

export const base = '/'
export const siteUrl = `${ORIGIN}${base}`
export const author = { '@type': 'Person', name: 'Iván Amat', url: siteUrl, sameAs: ['https://github.com/ivanamat'] }

/** Perfil del autor para la portada (ProfilePage, H-51): puesto y especialidades de su presentación. */
export const profile = {
  ...author,
  jobTitle: 'DevSecOps / AI Engineering',
  knowsAbout: [
    'DevSecOps',
    'AI Engineering',
    'Cloud-native platform architecture',
    'AI-assisted software development',
    'Spec-Driven Development (SDD)',
    'macOS app development',
  ],
}

/** Idioma de cada locale: código del sitio → BCP 47 y locale de Open Graph. */
export const LOCALES: Record<string, { hreflang: string; og: string; name: string }> = {
  es: { hreflang: 'es', og: 'es_ES', name: 'Iván Amat' },
  en: { hreflang: 'en', og: 'en_US', name: 'Iván Amat' },
  fr: { hreflang: 'fr', og: 'fr_FR', name: 'Iván Amat' },
  de: { hreflang: 'de', og: 'de_DE', name: 'Iván Amat' },
  pt: { hreflang: 'pt-BR', og: 'pt_BR', name: 'Iván Amat' },
  zh: { hreflang: 'zh-Hans', og: 'zh_CN', name: 'Iván Amat' },
}
// Idioma de x-default para los buscadores (inglés); la raíz del sitio redirige con domain.mts (español).
const DEFAULT_LANG = 'en'

const T: Record<string, Record<string, string>> = {
  es: { home: 'Inicio', apps: 'Aplicaciones para macOS', install: 'Instalación', user_guide: 'Guía de uso', os: 'o posterior' },
  en: { home: 'Home', apps: 'macOS apps', install: 'Installation', user_guide: 'User guide', os: 'or later' },
  fr: { home: 'Accueil', apps: 'Applications pour macOS', install: 'Installation', user_guide: 'Guide d’utilisation', os: 'ou version ultérieure' },
  de: { home: 'Startseite', apps: 'Anwendungen für macOS', install: 'Installation', user_guide: 'Benutzerhandbuch', os: 'oder neuer' },
  pt: { home: 'Início', apps: 'Aplicativos para macOS', install: 'Instalação', user_guide: 'Guia de uso', os: 'ou posterior' },
  zh: { home: '首页', apps: 'macOS 应用', install: '安装', user_guide: '使用指南', os: '或更高版本' },
}

/** «es/apps/x/install.md» → «es/apps/x/install»; «es/index.md» → «es/»; «index.md» → «». */
export function pagePath(relativePath: string): string {
  return relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
}

/** Idioma de la página y ruta relativa dentro de él («es/apps/x» → ['es', 'apps/x']). */
export function splitLang(path: string): [string | null, string] {
  const m = path.match(/^([a-z]{2})(?:\/|$)(.*)$/)
  return m && LOCALES[m[1]] ? [m[1], m[2]] : [null, path]
}

/**
 * Alternativas de idioma de una página: las versiones que existen en docs/<idioma>/ y x-default
 * (la raíz para las portadas, la versión inglesa para el resto).
 */
export function alternates(relativePath: string, srcDir: string): { lang: string; url: string }[] {
  const path = pagePath(relativePath)
  const [lang, rest] = splitLang(path)
  const isHome = lang === null ? path === '' : rest === ''
  const file = relativePath.replace(/^[a-z]{2}\//, '')
  const out: { lang: string; url: string }[] = []
  for (const code of Object.keys(LOCALES)) {
    if (lang === null && !isHome) break
    const candidate = isHome ? `${code}/index.md` : `${code}/${file}`
    if (existsSync(join(srcDir, candidate))) out.push({ lang: LOCALES[code].hreflang, url: `${siteUrl}${pagePath(candidate)}` })
  }
  if (out.length) {
    const def = isHome ? siteUrl : out.find((a) => a.lang === LOCALES[DEFAULT_LANG].hreflang)?.url ?? out[0].url
    out.push({ lang: 'x-default', url: def })
  }
  return out
}

/** App de una ruta «<idioma>/apps/<slug>/<página>», si la hay. */
export function appOf(path: string, apps: AppData[]): { app: AppData; page: string } | null {
  const m = splitLang(path)[1].match(/^apps\/([^/]+)\/?(.*)$/)
  const app = m && apps.find((a) => a.slug === m[1])
  return app ? { app, page: m![2] || 'index' } : null
}

export function softwareApplication(app: AppData, lang: string) {
  const t = T[lang]
  const s = app.stable
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: app.name,
    description: app.summary[lang],
    url: `${siteUrl}${lang}/apps/${app.slug}/`,
    operatingSystem: `macOS ${app.requirements.macos} ${t.os}`,
    applicationCategory: 'UtilitiesApplication',
    inLanguage: app.languages,
    image: `${siteUrl}assets/apps/${app.slug}/icon/icon-512.png`,
    author,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    ...(s
      ? {
          softwareVersion: s.version,
          datePublished: s.published_at.slice(0, 10),
          downloadUrl: `${siteUrl}${lang}/apps/${app.slug}/download`,
          installUrl: `${siteUrl}${lang}/apps/${app.slug}/install`,
        }
      : {}),
  }
}

export function breadcrumbs(app: AppData, lang: string, page: string) {
  const t = T[lang]
  const items = [
    { name: t.home, url: `${siteUrl}${lang}/` },
    { name: t.apps, url: `${siteUrl}${lang}/apps/` },
    { name: app.name, url: `${siteUrl}${lang}/apps/${app.slug}/` },
  ]
  if (t[page]) items.push({ name: t[page], url: `${siteUrl}${lang}/apps/${app.slug}/${page}` })
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: it.url })),
  }
}

export function website(lang: string, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: LOCALES[lang].name,
    url: `${siteUrl}${lang}/`,
    inLanguage: LOCALES[lang].hreflang,
    description,
    publisher: author,
    author,
  }
}

/** Título del canal RSS de cada idioma y texto «Publicaciones» de las migas. */
const FEED_TITLE: Record<LangCode, string> = {
  es: 'Publicaciones de Iván Amat',
  en: 'Posts by Iván Amat',
  fr: 'Publications d’Iván Amat',
  de: 'Beiträge von Iván Amat',
  pt: 'Publicações de Iván Amat',
  zh: 'Iván Amat 的文章',
}
export const POSTS_TEXT = Object.fromEntries(
  Object.entries(FEED_TITLE).map(([l, feed]) => [l, { posts: NAV_TEXT[l as LangCode].posts, feed }]),
) as Record<LangCode, { posts: string; feed: string }>

const isoDate = (d: unknown) => (d instanceof Date ? d.toISOString().slice(0, 10) : String(d ?? '').slice(0, 10))

const ld = (data: object): HeadConfig => ['script', { type: 'application/ld+json' }, JSON.stringify(data)]

/** Todas las etiquetas SEO de una página. */
export function seoHead(
  page: { relativePath: string; title: string; description: string; noindex?: boolean; frontmatter?: Record<string, any> },
  ctx: { srcDir: string; apps: AppData[] },
): HeadConfig[] {
  const path = pagePath(page.relativePath)
  const url = `${siteUrl}${path}`
  const [lang] = splitLang(path)
  const title = page.title || LOCALES[lang ?? DEFAULT_LANG].name
  const fm = page.frontmatter ?? {}
  const article = isPostPath(page.relativePath) && !page.noindex
  const image = fm.image ? `${ORIGIN}${fm.image}` : `${siteUrl}assets/brand/social/og/ivanamat-github-io.png`
  const head: HeadConfig[] = [
    ['link', { rel: 'canonical', href: url }],
    ['meta', { property: 'og:type', content: article ? 'article' : 'website' }],
    ['meta', { property: 'og:image', content: image }],
    ['meta', { property: 'og:title', content: title }],
    ['meta', { property: 'og:url', content: url }],
    ['meta', { name: 'twitter:title', content: title }],
    ['meta', { name: 'twitter:image', content: image }],
  ]
  if (page.description) {
    head.push(['meta', { property: 'og:description', content: page.description }])
    head.push(['meta', { name: 'twitter:description', content: page.description }])
  }
  for (const a of alternates(page.relativePath, ctx.srcDir)) head.push(['link', { rel: 'alternate', hreflang: a.lang, href: a.url }])
  if (lang) {
    head.push(['meta', { property: 'og:locale', content: LOCALES[lang].og }])
    for (const other of Object.keys(LOCALES).filter((c) => c !== lang))
      head.push(['meta', { property: 'og:locale:alternate', content: LOCALES[other].og }])
    const feed = POSTS_TEXT[lang as LangCode].feed
    head.push(['link', { rel: 'alternate', type: 'application/rss+xml', title: feed, href: `${siteUrl}${lang}/feed.xml` }])
  }
  if (page.noindex) {
    head.push(['meta', { name: 'robots', content: 'noindex' }])
    return head
  }
  if (lang && splitLang(path)[1] === '') {
    head.push(ld(website(lang, page.description)))
    head.push(ld({
      '@context': 'https://schema.org', '@type': 'ProfilePage', url, inLanguage: LOCALES[lang].hreflang,
      name: page.title, description: page.description, mainEntity: profile,
    }))
  }
  if (article && lang) {
    const date = isoDate(fm.date)
    head.push(['meta', { property: 'article:published_time', content: date }])
    head.push(['meta', { property: 'article:author', content: siteUrl }])
    head.push(ld({
      '@context': 'https://schema.org', '@type': 'BlogPosting', headline: page.title, description: page.description,
      datePublished: date, dateModified: isoDate(fm.updated ?? fm.date), inLanguage: LOCALES[lang].hreflang,
      image, url, mainEntityOfPage: url, author, publisher: author,
    }))
    head.push(ld({
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: T[lang].home, item: `${siteUrl}${lang}/` },
        { '@type': 'ListItem', position: 2, name: POSTS_TEXT[lang as LangCode].posts, item: `${siteUrl}${lang}/posts/` },
        { '@type': 'ListItem', position: 3, name: page.title, item: url },
      ],
    }))
  }
  const found = lang ? appOf(path, ctx.apps) : null
  if (found && lang) {
    if (found.page === 'index' || found.page === 'install') head.push(ld(softwareApplication(found.app, lang)))
    head.push(ld(breadcrumbs(found.app, lang, found.page)))
  }
  return head
}

/** Entradas del sitemap: sin redirecciones ni 404 y con sus alternativas de idioma. */
export function sitemapItems<T extends { url: string; links?: unknown }>(items: T[], srcDir: string, excluded: Set<string>): T[] {
  return items
    .filter((it) => !excluded.has(it.url) && !/(^|\/)404(\.html)?$/.test(it.url))
    .map((it) => {
      const rel = it.url === '' ? 'index.md' : it.url.endsWith('/') ? `${it.url}index.md` : `${it.url}.md`
      const links = alternates(rel, srcDir).map((a) => ({ lang: a.lang, url: a.url }))
      return links.length ? { ...it, links } : it
    })
}
