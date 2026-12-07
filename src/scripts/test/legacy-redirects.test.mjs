import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { fileFor, legacyRedirects, redirectPage } from '../legacy-redirects.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const docs = join(root, 'docs')
const map = legacyRedirects(docs)
// URL de https://ivanamat.github.io/macos/sitemap.xml publicadas antes de la migración (H-37).
const published = readFileSync(join(dirname(fileURLToPath(import.meta.url)), 'fixtures/macos-sitemap-2026-12-07.txt'), 'utf8')
  .split('\n').filter(Boolean).map((u) => new URL(u).pathname)

test('cada URL publicada en /macos/ tiene su redirección', () => {
  const missing = published.filter((p) => !map.has(p))
  assert.deepEqual(missing, [])
  assert.equal(published.length, 55)
})

test('cada redirección lleva a una página que existe', () => {
  for (const [from, to] of map) {
    const rel = to === '/' ? 'index.md' : to.endsWith('/') ? `${to.slice(1)}index.md` : `${to.slice(1)}.md`
    assert.ok(existsSync(join(docs, rel)), `${from} → ${to}: no existe docs/${rel}`)
  }
})

test('rutas concretas', () => {
  assert.equal(map.get('/macos/'), '/')
  assert.equal(map.get('/macos/de/'), '/de/apps/')
  assert.equal(map.get('/macos/es/apps/'), '/es/apps/all')
  assert.ok(!map.has('/macos/es/apps/all'))
  assert.equal(map.get('/macos/fr/apps/macos-file-transfer-client/user_guide'), '/fr/apps/macos-file-transfer-client/user_guide')
  assert.equal(map.get('/macos/es/apps/macos-file-transfer-client/download'), '/es/apps/macos-file-transfer-client/download')
  assert.equal(map.get('/macos/de/privacy'), '/de/privacy')
  assert.ok(![...map.keys()].some((k) => k.includes('/posts')))
})

test('archivo servido por GitHub Pages', () => {
  assert.equal(fileFor('/macos/'), 'macos/index.html')
  assert.equal(fileFor('/macos/es/apps/x/install'), 'macos/es/apps/x/install.html')
})

test('página de redirección', () => {
  const html = redirectPage('/fr/apps/x/user_guide')
  assert.match(html, /<link rel="canonical" href="https:\/\/ivanamat\.github\.io\/fr\/apps\/x\/user_guide">/)
  assert.match(html, /location\.replace\("\/fr\/apps\/x\/user_guide"\+location\.search\+location\.hash\)/)
  assert.match(html, /http-equiv="refresh" content="0; url=\/fr\/apps\/x\/user_guide"/)
  assert.match(html, /<html lang="fr">/)
})
