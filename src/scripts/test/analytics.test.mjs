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
