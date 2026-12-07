import { resolve } from 'node:path'
import { defineConfig } from 'vitepress'
import { loadApps } from './apps.mts'
import { buildLocales, searchLocales, ui } from './locales.mts'
import { base, seoHead, siteUrl, sitemapItems } from './seo.mts'
import { analyticsHeadScript } from './analytics.mts'

const asset = (p: string) => `${base}assets/${p}`
const apps = loadApps()
// Páginas que no deben indexarse (redirecciones de descarga): se excluyen también del sitemap.
const noindexUrls = new Set<string>()

export default defineConfig({
  base,
  srcDir: 'docs',
  cleanUrls: true,
  lastUpdated: true,
  // La raíz (docs/index.md) solo redirige al idioma; los textos de cada idioma están en locales.mts.
  lang: 'en-US',
  title: ui.en.title,
  description: ui.en.description,
  locales: buildLocales(),
  head: [
    // Primero: consentimiento denegado por defecto y Tag Manager (analytics.mts).
    ['script', {}, analyticsHeadScript()],
    // Verificación de Search Console (propiedad de prefijo de URL https://ivanamat.github.io/macos/).
    // Search Console: propiedad del dominio https://ivanamat.github.io/ (H-32) y la anterior de /macos/.
    ['meta', { name: 'google-site-verification', content: 'XfhyrERRKWmkM99EHekiFgHanpkBZk6OlSqrRh0PZVk' }],
    ['meta', { name: 'google-site-verification', content: 'SQhih8L5sY3FvMBVHW6-svnjlMQzN71O0R48t2C7kVw' }],
    ['link', { rel: 'icon', sizes: '48x48', href: asset('brand/favicon/favicon.ico') }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: asset('brand/favicon/favicon-32.png') }],
    ['link', { rel: 'apple-touch-icon', href: asset('brand/favicon/apple-touch-icon.png') }],
    ['link', { rel: 'manifest', href: `${base}site.webmanifest` }],
    ['meta', { name: 'theme-color', content: '#C63F55' }],
    ['meta', { name: 'author', content: 'Iván Amat' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Iván Amat · macOS apps' }],
    ['meta', { property: 'og:image', content: `${siteUrl}assets/brand/social/og-image.png` }],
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
        const url = `https://github.com/ivanamat/macos/releases/download/${app.stable.tag}/${app.stable.asset}`
        pageData.frontmatter.head.push(['meta', { 'http-equiv': 'refresh', content: `0; url=${url}` }])
      }
      noindexUrls.add(pageData.relativePath.replace(/\.md$/, ''))
    }
    // Canonical, hreflang, Open Graph, Twitter y JSON-LD (seo.mts).
    pageData.frontmatter.head.push(
      ...seoHead(
        { relativePath: pageData.relativePath, title: pageData.title, description: pageData.description, noindex: Boolean(slug) },
        { srcDir: siteConfig.srcDir, apps },
      ),
    )
  },
  themeConfig: {
    logo: { src: '/assets/brand/png/logo-tile-64.png', alt: 'AMAT' },
    siteTitle: 'macOS apps',
    socialLinks: [{ icon: 'github', link: 'https://github.com/ivanamat/macos' }],
    search: { provider: 'local', options: { locales: searchLocales } },
  },
  sitemap: {
    hostname: siteUrl,
    transformItems: (items) => sitemapItems(items, resolve(import.meta.dirname, '../docs'), noindexUrls),
  },
})
