import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitepress'
import { loadApps } from './apps.mts'
import { buildLocales, searchLocales, ui } from './locales.mts'
import { base, seoHead, siteUrl, sitemapItems } from './seo.mts'
import { analyticsHeadScript } from './analytics.mts'
import { heroImage, imagesPlugin } from './images.mts'

const asset = (p: string) => `${base}assets/${p}`
// Originales de las imágenes (PNG), para su tamaño (H-45).
const ASSETS = resolve(import.meta.dirname, '../assets')
const apps = loadApps()
// Páginas que no deben indexarse (redirecciones de descarga): se excluyen también del sitemap.
const noindexUrls = new Set<string>()

export default defineConfig({
  base,
  srcDir: 'docs',
  cleanUrls: true,
  lastUpdated: true,
  // Enlaces externos del contenido en otra pestaña y sin acceso a esta ventana (issue-reporting, H-44).
  markdown: {
    externalLinks: { target: '_blank', rel: 'noopener noreferrer' },
    // Imágenes en WebP con tamaño, carga diferida y decodificación asíncrona (site-performance, H-45).
    config: (md) => imagesPlugin(md, ASSETS),
  },
  // La raíz (docs/index.md) solo redirige al idioma; los textos de cada idioma están en locales.mts.
  lang: 'en-US',
  title: ui.en.title,
  description: ui.en.description,
  locales: buildLocales(),
  head: [
    // Primero: consentimiento denegado por defecto y Tag Manager (analytics.mts).
    ['script', {}, analyticsHeadScript()],
    // Search Console: propiedad de prefijo de URL https://ivanamat.github.io/ (H-32) y la anterior de
    // /macos/ (se puede borrar cuando se quiera; su etiqueta no estorba).
    ['meta', { name: 'google-site-verification', content: 'XfhyrERRKWmkM99EHekiFgHanpkBZk6OlSqrRh0PZVk' }],
    ['meta', { name: 'google-site-verification', content: 'SQhih8L5sY3FvMBVHW6-svnjlMQzN71O0R48t2C7kVw' }],
    ['link', { rel: 'icon', sizes: '48x48', href: asset('brand/favicon/favicon.ico') }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: asset('brand/favicon/favicon-32.png') }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: asset('brand/favicon/favicon.svg') }],
    ['link', { rel: 'apple-touch-icon', href: asset('brand/favicon/apple-touch-icon.png') }],
    ['link', { rel: 'manifest', href: `${base}site.webmanifest` }],
    ['meta', { name: 'theme-color', content: '#C63F55' }],
    ['meta', { name: 'author', content: 'Iván Amat' }],
    ['meta', { property: 'og:site_name', content: 'Iván Amat' }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ],
  transformPageData(pageData, { siteConfig }) {
    pageData.frontmatter.head ??= []
    // Páginas download.md: redirección al .dmg vigente también sin JavaScript, y sin indexar.
    const slug = pageData.frontmatter.download_app
    if (slug) {
      const app = apps.find((a) => a.slug === slug)
      if (!app) throw new Error(`download_app desconocida en ${pageData.relativePath}: ${slug}`)
      if (app.stable) {
        const url = `https://github.com/ivanamat/ivanamat.github.io/releases/download/${app.stable.tag}/${app.stable.asset}`
        pageData.frontmatter.head.push(['meta', { 'http-equiv': 'refresh', content: `0; url=${url}` }])
      }
      noindexUrls.add(pageData.relativePath.replace(/\.md$/, ''))
    }
    // Imagen principal de las portadas en WebP, con tamaño, prioridad alta y precarga (H-45).
    const preload = heroImage(pageData.frontmatter, ASSETS)
    if (preload) pageData.frontmatter.head.push(preload)
    // Canonical, hreflang, Open Graph, Twitter y JSON-LD (seo.mts).
    pageData.frontmatter.head.push(
      ...seoHead(
        { relativePath: pageData.relativePath, title: pageData.title, description: pageData.description, noindex: Boolean(slug) || pageData.isNotFound, frontmatter: pageData.frontmatter },
        { srcDir: siteConfig.srcDir, apps },
      ),
    )
  },
  themeConfig: {
    logo: { src: '/assets/brand/logo/png/amat-tech-square-128.webp', alt: 'AMAT', width: 24, height: 24 },
    siteTitle: 'Iván Amat',
    socialLinks: [{ icon: 'github', link: 'https://github.com/ivanamat' }],
    search: { provider: 'local', options: { locales: searchLocales } },
  },
  vite: {
    resolve: {
      // Menús de idioma y apariencia con ✓ (H-41): sustituyen a los componentes de VitePress.
      alias: [
        ['VPNavBarTranslations', 'DomainNavBarLanguages'],
        ['VPNavScreenTranslations', 'DomainNavScreenLanguages'],
        ['VPNavBarAppearance', 'DomainNavBarAppearance'],
        ['VPNavScreenAppearance', 'DomainNavScreenAppearance'],
        ['VPNavBarExtra', 'DomainNavBarExtra'],
      ].map(([from, to]) => ({
        find: new RegExp(`^.*\\/${from}\\.vue$`),
        replacement: fileURLToPath(new URL(`./theme/components/menus/${to}.vue`, import.meta.url)),
      })),
    },
  },
  sitemap: {
    hostname: siteUrl,
    transformItems: (items) => sitemapItems(items, resolve(import.meta.dirname, '../docs'), noindexUrls),
  },
})
