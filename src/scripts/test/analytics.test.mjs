import { test } from 'node:test'
import assert from 'node:assert/strict'
import { analyticsHeadScript, GTM_ID } from '../../.vitepress/analytics.mts'

test('consentimiento denegado antes de cargar Tag Manager', () => {
  const s = analyticsHeadScript()
  const iDefault = s.indexOf("gtag('consent','default'")
  const iRestore = s.indexOf("localStorage.getItem('hub-consent')")
  const iGtm = s.indexOf("event:'gtm.js'")
  assert.ok(iDefault >= 0 && iDefault < iRestore && iRestore < iGtm)
  for (const k of ['ad_storage', 'ad_user_data', 'ad_personalization', 'analytics_storage']) assert.match(s, new RegExp(`${k}:'denied'`))
  assert.ok(s.includes(`'dataLayer','${GTM_ID}'`))
})

test('el ID se valida', () => {
  assert.throws(() => analyticsHeadScript("GTM-X');alert(1);//"))
})

test('el sitio compilado carga el contenedor sin <noscript>', async () => {
  const { readFileSync, existsSync } = await import('node:fs')
  const f = new URL('../../.vitepress/dist/es/index.html', import.meta.url)
  if (!existsSync(f)) return // sin compilar (npm test antes de docs:build)
  const html = readFileSync(f, 'utf8')
  assert.ok(html.indexOf("gtag('consent','default'") < html.indexOf('gtm.js?id='))
  assert.ok(!html.includes('googletagmanager.com/ns.html'))
})

test('Tag Manager se descarga después de cargar la página (H-45)', () => {
  const s = analyticsHeadScript()
  // gtm.js entra en dataLayer al principio; la descarga del contenedor espera a «load».
  assert.ok(s.indexOf("event:'gtm.js'") < s.indexOf("addEventListener('load'"))
  assert.match(s, /readyState==='complete'/)
  assert.match(s, /requestIdleCallback\(load,\{timeout:2000\}\)/)
  const run = new Function('window', 'document', 'setTimeout', s.replace(/^window\.dataLayer[\s\S]*?\n\(function\(w,d/m, '(function(w,d'))
  const inserted = []
  const listeners = {}
  const doc = { readyState: 'loading', getElementsByTagName: () => [{ parentNode: { insertBefore: (j) => inserted.push(j.src) } }], createElement: () => ({}) }
  const win = { dataLayer: [], addEventListener: (e, f) => { listeners[e] = f } }
  run(win, doc, (f) => f())
  assert.equal(inserted.length, 0)
  assert.equal(win.dataLayer[0].event, 'gtm.js')
  listeners.load()
  assert.deepEqual(inserted, [`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`])
})
