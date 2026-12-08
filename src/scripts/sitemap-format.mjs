#!/usr/bin/env node
// Formato del sitemap (spec site-seo, H-43). VitePress genera dist/sitemap.xml en cada compilación con
// las URL, la fecha de cada página (git) y sus alternativas de idioma. Este paso lo reescribe con el
// mismo formato que Sitemap Generator para macOS, que Search Console lee sin problemas:
// - una etiqueta por línea y solo los espacios de nombres que se usan (xhtml e image);
// - URL ordenadas por profundidad y después alfabéticamente;
// - lastmod W3C sin milisegundos, changefreq «weekly» y priority 1.0 − 0.2 por nivel (mínimo 0.1);
// - las imágenes de cada página (<img>, sin data:), sin repetir.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { isMain } from './lib/is-main.mjs'

export const MAX_IMAGES_PER_URL = 1000

const unescape = (s) => s.replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
export const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')

/** Lee las entradas del sitemap de VitePress: loc, lastmod y alternativas. */
export function parseSitemap(xml) {
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, body]) => ({
    loc: unescape(body.match(/<loc>([^<]*)<\/loc>/)?.[1] ?? ''),
    lastmod: body.match(/<lastmod>([^<]*)<\/lastmod>/)?.[1],
    alternates: [...body.matchAll(/<xhtml:link\b[^>]*hreflang="([^"]*)"[^>]*href="([^"]*)"/g)].map(([, hreflang, href]) => ({
      hreflang: unescape(hreflang),
      href: unescape(href),
    })),
  })).filter((u) => u.loc)
}

/** Profundidad por la ruta: «/» 0, «/es/» 1, «/es/apps/» 2, «/es/apps/x/install» 4. */
export function depthOf(loc) {
  return new URL(loc).pathname.split('/').filter(Boolean).length
}

/** Prioridad automática de Sitemap Generator: 1.0 − 0.2 por nivel, con un mínimo de 0.1. */
export const priority = (depth) => (Math.max(1, 10 - 2 * depth) / 10).toFixed(1)

/** Fecha W3C sin milisegundos: 2026-12-08T00:52:02Z. */
export function w3c(value) {
  const d = new Date(value)
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString().replace(/\.\d{3}Z$/, 'Z')
}

/** Imágenes de una página HTML (<img src>, sin data:), resueltas contra su URL y sin repetir. */
export function imagesOf(html, pageUrl) {
  const seen = new Set()
  for (const [, attrs] of html.matchAll(/<img\b([^>]*)>/gi)) {
    const src = attrs.match(/\bsrc="([^"]*)"/i)?.[1] ?? attrs.match(/\bsrc='([^']*)'/i)?.[1]
    if (!src || src.toLowerCase().startsWith('data:')) continue
    try {
      seen.add(new URL(unescape(src), pageUrl).href)
    } catch {
      // URL inválida: se ignora, como en Sitemap Generator.
    }
    if (seen.size >= MAX_IMAGES_PER_URL) break
  }
  return [...seen]
}

/** Ruta del HTML compilado de una URL: «/» → index.html, «/es/» → es/index.html, «/es/x» → es/x.html. */
export function htmlFileFor(loc) {
  const p = decodeURIComponent(new URL(loc).pathname)
  return p.endsWith('/') ? `${p.slice(1)}index.html` : `${p.slice(1)}.html`
}

/** Sitemap con el formato de Sitemap Generator. `images` es loc → lista de imágenes. */
export function formatSitemap(entries, images = new Map(), now = new Date()) {
  const urls = [...new Map(entries.map((e) => [e.loc, e])).values()]
    .map((e) => ({ ...e, depth: depthOf(e.loc) }))
    .sort((a, b) => a.depth - b.depth || (a.loc < b.loc ? -1 : a.loc > b.loc ? 1 : 0))
  const useImages = urls.some((u) => images.get(u.loc)?.length)
  const useHreflang = urls.some((u) => u.alternates.length)

  let s = '<?xml version="1.0" encoding="UTF-8"?>\n'
  s += `<!-- ivanamat.github.io · ${w3c(now)} · ${urls.length} URLs -->\n`
  s += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'
  if (useImages) s += '\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'
  if (useHreflang) s += '\n        xmlns:xhtml="http://www.w3.org/1999/xhtml"'
  s += '>\n'
  for (const u of urls) {
    s += '  <url>\n'
    s += `    <loc>${escape(u.loc)}</loc>\n`
    const lastmod = u.lastmod && w3c(u.lastmod)
    if (lastmod) s += `    <lastmod>${lastmod}</lastmod>\n`
    s += '    <changefreq>weekly</changefreq>\n'
    s += `    <priority>${priority(u.depth)}</priority>\n`
    for (const a of u.alternates) {
      s += `    <xhtml:link rel="alternate" hreflang="${escape(a.hreflang)}" href="${escape(a.href)}"/>\n`
    }
    for (const img of images.get(u.loc) ?? []) {
      s += `    <image:image>\n      <image:loc>${escape(img)}</image:loc>\n    </image:image>\n`
    }
    s += '  </url>\n'
  }
  s += '</urlset>\n'
  return s
}

/** Reescribe dist/sitemap.xml. Devuelve el número de URL. */
export function writeSitemap(root) {
  const dist = join(root, '.vitepress/dist')
  const file = join(dist, 'sitemap.xml')
  if (!existsSync(file)) throw new Error('falta .vitepress/dist/sitemap.xml: ¿se ha compilado el sitio?')
  const entries = parseSitemap(readFileSync(file, 'utf8'))
  if (!entries.length) throw new Error('el sitemap de VitePress no tiene URL')
  const images = new Map()
  for (const e of entries) {
    const html = join(dist, htmlFileFor(e.loc))
    if (existsSync(html)) images.set(e.loc, imagesOf(readFileSync(html, 'utf8'), e.loc))
  }
  writeFileSync(file, formatSitemap(entries, images))
  return entries.length
}

if (isMain(import.meta.url)) {
  const n = writeSitemap(resolve(dirname(fileURLToPath(import.meta.url)), '..'))
  console.log(`sitemap-format: ${n} URL con el formato de Sitemap Generator`)
}
