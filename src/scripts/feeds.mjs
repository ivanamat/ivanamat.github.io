#!/usr/bin/env node
// RSS 2.0 por idioma (/<idioma>/feed.xml) con las publicaciones de docs/<idioma>/posts/. Se ejecuta tras
// `vitepress build`. Cada entrada enlaza a la publicación y lleva su descripción y su imagen.
import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadPosts } from '../.vitepress/posts.mts'
import { LANGUAGES, ORIGIN } from '../.vitepress/domain.mts'
import { POSTS_TEXT } from '../.vitepress/seo.mts'
import { ui } from '../.vitepress/locales.mts'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const rfc822 = (d) => new Date(`${d}T09:00:00Z`).toUTCString()

/** Tamaño de la imagen en assets/ (RSS exige length en enclosure). */
const publicSize = (img) => {
  const f = resolve(dirname(fileURLToPath(import.meta.url)), '..', `.${img}`)
  return existsSync(f) ? statSync(f).size : 0
}

export function feed(lang, posts) {
  const L = LANGUAGES.find((l) => l.code === lang)
  const self = `${ORIGIN}/${lang}/feed.xml`
  const items = posts.map((p) => {
    const url = `${ORIGIN}/${lang}/posts/${p.slug}`
    return `<item><title>${esc(p.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid>` +
      `<pubDate>${rfc822(p.date)}</pubDate><description>${esc(p.description)}</description>` +
      (p.image ? `<enclosure url="${ORIGIN}${p.image}" type="image/png" length="${publicSize(p.image)}"/>` : '') + `</item>`
  }).join('')
  const last = posts[0] ? `<lastBuildDate>${rfc822(posts[0].date)}</lastBuildDate>` : ''
  return `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>` +
    `<title>${esc(POSTS_TEXT[lang].feed)}</title><link>${ORIGIN}/${lang}/posts/</link>` +
    `<description>${esc(ui[lang].description)}</description><language>${L.lang}</language>${last}` +
    `<atom:link href="${self}" rel="self" type="application/rss+xml"/>${items}</channel></rss>\n`
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
  for (const { code } of LANGUAGES) {
    const posts = loadPosts(join(root, 'docs'), code)
    const out = join(root, '.vitepress/dist', code, 'feed.xml')
    mkdirSync(dirname(out), { recursive: true })
    writeFileSync(out, feed(code, posts))
  }
  console.log(`feed.xml: ${LANGUAGES.map((l) => l.code).join(', ')}`)
}
