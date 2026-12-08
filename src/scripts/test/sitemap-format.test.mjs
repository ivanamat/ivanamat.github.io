// Formato del sitemap igual que el de Sitemap Generator (site-seo, H-43).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { depthOf, formatSitemap, htmlFileFor, imagesOf, parseSitemap, priority, w3c } from '../sitemap-format.mjs'

const U = 'https://ivanamat.github.io'
const vitepress = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"><url><loc>${U}/es/apps/all</loc><lastmod>2026-12-07T23:27:51.000Z</lastmod><xhtml:link rel="alternate" hreflang="es" href="${U}/es/apps/all"/><xhtml:link rel="alternate" hreflang="x-default" href="${U}/en/apps/all"/></url><url><loc>${U}/</loc><lastmod>2026-12-08T00:52:02.000Z</lastmod></url><url><loc>${U}/es/</loc></url></urlset>`

test('lee las URL, fechas y alternativas del sitemap de VitePress', () => {
  const e = parseSitemap(vitepress)
  assert.equal(e.length, 3)
  assert.deepEqual(e[0].alternates.map((a) => a.hreflang), ['es', 'x-default'])
  assert.equal(e[2].lastmod, undefined)
})

test('profundidad, prioridad, fecha y archivo HTML', () => {
  assert.deepEqual([`${U}/`, `${U}/es/`, `${U}/es/apps/`, `${U}/es/apps/x/install`].map(depthOf), [0, 1, 2, 4])
  assert.deepEqual([0, 1, 2, 4, 9].map(priority), ['1.0', '0.8', '0.6', '0.2', '0.1'])
  assert.equal(w3c('2026-12-07T23:27:51.000Z'), '2026-12-07T23:27:51Z')
  assert.equal(htmlFileFor(`${U}/`), 'index.html')
  assert.equal(htmlFileFor(`${U}/es/apps/`), 'es/apps/index.html')
  assert.equal(htmlFileFor(`${U}/es/apps/all`), 'es/apps/all.html')
})

test('imágenes: resueltas, sin data: y sin repetir', () => {
  const html = '<img src="/assets/a.png" alt="A"><img class="x" src="/assets/a.png"><img src="data:image/png;base64,AA"><img src="https://cdn.example/b.jpg">'
  assert.deepEqual(imagesOf(html, `${U}/es/`), [`${U}/assets/a.png`, 'https://cdn.example/b.jpg'])
})

test('formato de Sitemap Generator: orden, espacios de nombres y etiquetas', () => {
  const images = new Map([[`${U}/`, [`${U}/assets/logo.png`]]])
  const xml = formatSitemap(parseSitemap(vitepress), images, new Date('2026-12-08T01:00:00Z'))
  assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<!-- ivanamat.github.io · 2026-12-08T01:00:00Z · 3 URLs -->\n'))
  assert.ok(!xml.includes('sitemap-news') && !xml.includes('sitemap-video'))
  assert.ok(xml.includes('xmlns:image=') && xml.includes('xmlns:xhtml='))
  const locs = [...xml.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1])
  assert.deepEqual(locs, [`${U}/`, `${U}/es/`, `${U}/es/apps/all`])
  assert.match(xml, /<loc>https:\/\/ivanamat\.github\.io\/<\/loc>\n {4}<lastmod>2026-12-08T00:52:02Z<\/lastmod>\n {4}<changefreq>weekly<\/changefreq>\n {4}<priority>1\.0<\/priority>\n {4}<image:image>\n {6}<image:loc>https:\/\/ivanamat\.github\.io\/assets\/logo\.png<\/image:loc>\n {4}<\/image:image>\n {2}<\/url>/)
  assert.match(xml, /<priority>0\.4<\/priority>\n {4}<xhtml:link rel="alternate" hreflang="es" href="https:\/\/ivanamat\.github\.io\/es\/apps\/all"\/>/)
})
