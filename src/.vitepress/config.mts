import { defineConfig } from 'vitepress'
import { loadApps } from './apps.mts'
import { buildLocales, searchLocales, ui } from './locales.mts'

const base = '/macos/'
const siteUrl = `https://ivanamat.github.io${base}`
const asset = (p: string) => `${base}assets/${p}`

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
  transformPageData(pageData) {
    // Título y URL canónicos por página para Open Graph.
    const path = pageData.relativePath.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    pageData.frontmatter.head ??= []
    pageData.frontmatter.head.push(
      ['meta', { property: 'og:title', content: pageData.title || 'Iván Amat · macOS apps' }],
      ['meta', { property: 'og:url', content: `${siteUrl}${path}` }],
      ['link', { rel: 'canonical', href: `${siteUrl}${path}` }],
    )
    // Páginas download.md: redirección al .dmg vigente también sin JavaScript.
    const slug = pageData.frontmatter.download_app
    if (slug) {
      const app = loadApps().find((a) => a.slug === slug)
      if (!app) throw new Error(`download_app desconocida en ${pageData.relativePath}: ${slug}`)
      if (app.stable) {
        const url = `https://github.com/ivanamat/macos/releases/download/${app.stable.tag}/${app.stable.asset}`
        pageData.frontmatter.head.push(['meta', { 'http-equiv': 'refresh', content: `0; url=${url}` }])
      }
      pageData.frontmatter.head.push(['meta', { name: 'robots', content: 'noindex' }])
    }
  },
  themeConfig: {
    logo: { src: '/assets/brand/png/logo-tile-64.png', alt: 'AMAT' },
    siteTitle: 'macOS apps',
    socialLinks: [{ icon: 'github', link: 'https://github.com/ivanamat/macos' }],
    search: { provider: 'local', options: { locales: searchLocales } },
  },
  sitemap: { hostname: siteUrl },
})
