// Menú principal del dominio (domain-integration, H-35): la cabecera de cada idioma es exactamente NAV,
// en el mismo orden, sin elementos propios del hub; «Apps» va arriba en la barra lateral.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { buildLocales } from '../../.vitepress/locales.mts'
import { LANG_CODES, NAV, NAV_TEXT, sectionOf } from '../../.vitepress/domain.mts'

const locales = buildLocales()

test('la cabecera de cada idioma es NAV, en el mismo orden', () => {
  for (const code of LANG_CODES) {
    const nav = locales[code].themeConfig.nav
    assert.deepEqual(nav.map((n) => n.text), NAV.map((n) => NAV_TEXT[code][n.key]), code)
  }
})

test('textos del menú y de la barra lateral', () => {
  assert.deepEqual(LANG_CODES.map((c) => locales[c].themeConfig.nav[2].text), ['Aplicaciones para macOS', 'macOS apps', 'Applications pour macOS', 'Anwendungen für macOS', 'Aplicativos para macOS', 'macOS 应用'])
  assert.deepEqual(LANG_CODES.map((c) => locales[c].themeConfig.sidebar[`/${c}/apps/`][0].text), ['Todas las aplicaciones', 'All apps', 'Toutes les applications', 'Alle Anwendungen', 'Todos os aplicativos', '所有应用'])
})

test('enlaces de la cabecera: inicio, publicaciones y apps, todos relativos', () => {
  const nav = locales.fr.themeConfig.nav
  assert.deepEqual(nav.map((n) => n.link), ['/fr/', '/fr/posts/', '/fr/apps/'])
  assert.deepEqual(locales.es.themeConfig.nav.map((n) => n.text), ['Inicio', 'Publicaciones', 'Aplicaciones para macOS'])
  assert.equal(nav[0].activeMatch, '^/fr/$')
  assert.equal(nav[2].activeMatch, '^/fr/apps/')
  assert.ok(nav.every((n) => !n.target))
})

test('sección de la analítica (H-39)', () => {
  assert.equal(sectionOf('/zh/'), 'home')
  assert.equal(sectionOf('/es'), 'home')
  assert.equal(sectionOf('/'), 'home')
  assert.equal(sectionOf('/en/apps/macos-file-transfer-client/user_guide'), 'apps')
  assert.equal(sectionOf('/de/posts/file-transfer-0-2-0'), 'posts')
  assert.equal(sectionOf('/pt/privacy'), 'privacy')
  assert.equal(sectionOf('/es/privacy.html'), 'privacy')
  assert.equal(sectionOf('/es/proyectos/x'), 'proyectos')
})

test('«Todas las aplicaciones» es el primer elemento de la barra lateral y lleva al catálogo', () => {
  for (const code of LANG_CODES) {
    const sidebar = locales[code].themeConfig.sidebar[`/${code}/apps/`]
    assert.equal(sidebar[0].link, `/${code}/apps/all`, code)
    assert.equal(sidebar[0].items, undefined)
    assert.ok(sidebar.length > 1)
  }
})

test('redirección inicial: idioma guardado > navegador > español', async () => {
  const { languageRedirectScript, DEFAULT_LANG } = await import('../../.vitepress/domain.mts')
  assert.equal(DEFAULT_LANG, 'es')
  assert.ok(languageRedirectScript().includes(":'es'}"))
  const root = readFileSync(new URL('../../docs/index.md', import.meta.url), 'utf8')
  assert.match(root, /indexOf\(first\) >= 0 \? first : 'es'/)
})
