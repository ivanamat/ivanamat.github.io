// Publicaciones y RSS (spec home-and-posts).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { LANG_CODES } from '../../.vitepress/domain.mts'
import { loadPosts } from '../../.vitepress/posts.mts'
import { seoHead } from '../../.vitepress/seo.mts'
import { checkSeo } from '../check-seo.mjs'
import { feed } from '../feeds.mjs'

const root = resolve(import.meta.dirname, '../..')
const docs = join(root, 'docs')

test('publicaciones: las mismas en los seis idiomas, con fecha, captura y aplicación', () => {
  const slugs = LANG_CODES.map((l) => loadPosts(docs, l).map((p) => `${p.slug}@${p.date}@${p.cover}@${p.app}`).join(','))
  assert.ok(slugs[0].length > 0)
  assert.equal(new Set(slugs).size, 1)
})

test('publicación sin fecha, con imagen o captura inexistente o con aplicación desconocida: se indica', () => {
  const copy = mkdtempSync(join(tmpdir(), 'posts-'))
  cpSync(docs, join(copy, 'docs'), { recursive: true })
  cpSync(join(root, 'assets'), join(copy, 'assets'), { recursive: true })
  cpSync(join(root, 'apps'), join(copy, 'apps'), { recursive: true })
  const f = join(copy, 'docs/es/posts/file-transfer-0-2-0.md')
  writeFileSync(f, readFileSync(f, 'utf8').replace(/^date: .*$/m, '').replace(/^image: .*$/m, 'image: /assets/posts/nada.png').replace(/^cover: .*$/m, 'cover: /assets/posts/nada-ventana.png').replace(/^app: .*$/m, 'app: macos-nada'))
  const errors = checkSeo(copy)
  assert.ok(errors.some((e) => e.includes('falta la fecha')), errors.join('\n'))
  assert.ok(errors.some((e) => e.includes('no existe la imagen')), errors.join('\n'))
  assert.ok(errors.some((e) => e.includes('no existe la captura')), errors.join('\n'))
  assert.ok(errors.some((e) => e.includes('no existe la aplicación macos-nada')), errors.join('\n'))
})

test('RSS: canal del idioma, entrada con enlace, fecha e imagen', () => {
  const xml = feed('de', loadPosts(docs, 'de'))
  assert.match(xml, /<language>de-DE<\/language>/)
  assert.ok(xml.includes('<atom:link href="https://ivanamat.github.io/de/feed.xml" rel="self"'))
  assert.ok(xml.includes('<link>https://ivanamat.github.io/de/posts/file-transfer-0-2-0</link>'))
  assert.match(xml, /<pubDate>Mon, 07 Dec 2026 09:00:00 GMT<\/pubDate>/)
  assert.match(xml, /<enclosure url="https:\/\/ivanamat\.github\.io\/assets\/posts\/file-transfer-0-2-0\/og\.png" type="image\/png" length="[1-9]\d*"\/>/)
})

test('SEO de una publicación: article, BlogPosting y migas', () => {
  const fm = { date: '2026-12-07', image: '/assets/posts/file-transfer-0-2-0/og.png' }
  const head = seoHead({ relativePath: 'es/posts/file-transfer-0-2-0.md', title: 'T', description: 'D', frontmatter: fm }, { srcDir: docs, apps: [] })
  const json = JSON.stringify(head)
  assert.ok(json.includes('"og:type","content":"article"'))
  assert.ok(json.includes('https://ivanamat.github.io/assets/posts/file-transfer-0-2-0/og.png'))
  assert.ok(json.includes('BlogPosting'))
  assert.ok(json.includes('\\"name\\":\\"Publicaciones\\"'))
  assert.ok(json.includes('https://ivanamat.github.io/es/feed.xml'))
})
