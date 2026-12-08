import { test } from 'node:test'
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { alternates, appOf, breadcrumbs, pagePath, seoHead, sitemapItems, softwareApplication } from '../../.vitepress/seo.mts'
import { loadApps } from '../../.vitepress/apps.mts'

const srcDir = resolve(import.meta.dirname, '../../docs')
const apps = loadApps()
const app = apps.find((a) => a.slug === 'macos-file-transfer-client')
const U = 'https://ivanamat.github.io/'

test('rutas limpias', () => {
  assert.equal(pagePath('es/apps/x/install.md'), 'es/apps/x/install')
  assert.equal(pagePath('es/index.md'), 'es/')
  assert.equal(pagePath('index.md'), '')
})

test('hreflang: traducciones y x-default', () => {
  assert.deepEqual(alternates('es/apps/macos-file-transfer-client/user_guide.md', srcDir), [
    { lang: 'es', url: `${U}es/apps/macos-file-transfer-client/user_guide` },
    { lang: 'en', url: `${U}en/apps/macos-file-transfer-client/user_guide` },
    { lang: 'fr', url: `${U}fr/apps/macos-file-transfer-client/user_guide` },
    { lang: 'de', url: `${U}de/apps/macos-file-transfer-client/user_guide` },
    { lang: 'pt-BR', url: `${U}pt/apps/macos-file-transfer-client/user_guide` },
    { lang: 'zh-Hans', url: `${U}zh/apps/macos-file-transfer-client/user_guide` },
    { lang: 'x-default', url: `${U}es/apps/macos-file-transfer-client/user_guide` },
  ])
  assert.deepEqual(alternates('en/index.md', srcDir).at(-1), { lang: 'x-default', url: U })
})

test('SoftwareApplication con la versión vigente', () => {
  const ld = softwareApplication(app, 'es')
  assert.equal(ld.softwareVersion, app.stable.version)
  assert.equal(ld.operatingSystem, 'macOS 15.0 o posterior')
  assert.equal(ld.offers.price, '0')
  assert.equal(ld.downloadUrl, `${U}es/apps/macos-file-transfer-client/download`)
})

test('migas de pan de la instalación', () => {
  const names = breadcrumbs(app, 'en', 'install').itemListElement.map((i) => i.name)
  assert.deepEqual(names, ['Home', 'macOS apps', 'File Transfer', 'Installation'])
  assert.deepEqual(appOf('en/apps/macos-file-transfer-client/', apps).page, 'index')
})

test('cabecera completa de una página y noindex en redirecciones', () => {
  const head = seoHead({ relativePath: 'en/apps/macos-file-transfer-client/install.md', title: 'Install File Transfer', description: 'd' }, { srcDir, apps })
  const has = (pred) => head.some(pred)
  assert.ok(has(([t, a]) => t === 'link' && a.rel === 'canonical' && a.href === `${U}en/apps/macos-file-transfer-client/install`))
  assert.ok(has(([t, a]) => t === 'meta' && a.property === 'og:locale' && a.content === 'en_US'))
  assert.ok(has(([t, a]) => t === 'meta' && a.property === 'og:locale:alternate' && a.content === 'es_ES'))
  assert.equal(head.filter(([t, a]) => t === 'script' && a.type === 'application/ld+json').length, 2)
  const redirect = seoHead({ relativePath: 'en/apps/macos-file-transfer-client/download.md', title: 'Download', description: '', noindex: true }, { srcDir, apps })
  assert.ok(redirect.some(([t, a]) => t === 'meta' && a.name === 'robots' && a.content === 'noindex'))
  assert.ok(!redirect.some(([t]) => t === 'script'))
})

test('sitemap: excluye redirecciones y 404 y añade alternativas', () => {
  const items = sitemapItems(
    [{ url: 'es/apps/macos-file-transfer-client/install' }, { url: 'es/apps/macos-file-transfer-client/download' }, { url: '404' }],
    srcDir, new Set(['es/apps/macos-file-transfer-client/download']))
  assert.equal(items.length, 1)
  assert.deepEqual(items[0].links.map((l) => l.lang), ['es', 'en', 'fr', 'de', 'pt-BR', 'zh-Hans', 'x-default'])
})
