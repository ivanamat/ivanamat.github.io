// Menú principal del dominio (domain-integration, H-35): la cabecera de cada idioma es exactamente NAV,
// en el mismo orden, sin elementos propios del hub; «Apps» va arriba en la barra lateral.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildLocales } from '../../.vitepress/locales.mts'
import { LANG_CODES, NAV, NAV_TEXT } from '../../.vitepress/domain.mts'

const locales = buildLocales()

test('la cabecera de cada idioma es NAV, en el mismo orden', () => {
  for (const code of LANG_CODES) {
    const nav = locales[code].themeConfig.nav
    assert.deepEqual(nav.map((n) => n.text), NAV.map((n) => NAV_TEXT[code][n.key]), code)
  }
})

test('enlaces de la cabecera del hub: portada y publicaciones absolutas, el hub relativo', () => {
  const nav = locales.fr.themeConfig.nav
  assert.deepEqual(nav.map((n) => n.link), ['https://ivanamat.github.io/fr/', 'https://ivanamat.github.io/fr/posts/', '/fr/'])
  assert.equal(nav[0].text, 'Accueil')
  assert.equal(nav[0].target, '_self')
  assert.equal(nav[2].activeMatch, '^/fr/')
})

test('«Apps» es el primer elemento de la barra lateral y lleva al catálogo', () => {
  for (const code of LANG_CODES) {
    const sidebar = locales[code].themeConfig.sidebar[`/${code}/apps/`]
    assert.equal(sidebar[0].link, `/${code}/apps/`, code)
    assert.equal(sidebar[0].items, undefined)
    assert.ok(sidebar.length > 1)
  }
})
