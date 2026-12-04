import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cpSync, mkdtempSync, rmSync, writeFileSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { checkI18n } from '../check-i18n.mjs'

const repo = resolve(import.meta.dirname, '../..')
function copy() {
  const root = mkdtempSync(join(tmpdir(), 'hub-i18n-'))
  for (const p of ['docs/es', 'docs/en', 'apps', '.vitepress/locales.mts']) cpSync(join(repo, p), join(root, p), { recursive: true })
  return root
}

test('el repo actual pasa', () => {
  assert.deepEqual(checkI18n(repo), [])
})

test('traducción ausente: indica la ruta que falta', () => {
  const root = copy()
  rmSync(join(root, 'docs/en/apps/macos-file-transfer-client/user_guide.md'))
  assert.deepEqual(checkI18n(root), ['falta docs/en/apps/macos-file-transfer-client/user_guide.md'])
})

test('resumen de app sin un idioma', () => {
  const root = copy()
  const f = join(root, 'apps/macos-file-transfer-client/app.json')
  const app = JSON.parse(readFileSync(f, 'utf8')); delete app.summary.en
  writeFileSync(f, JSON.stringify(app))
  assert.ok(checkI18n(root).includes('apps/macos-file-transfer-client/app.json: falta summary.en'))
})

test('idioma no registrado en la configuración', () => {
  const root = copy()
  cpSync(join(root, 'docs/en'), join(root, 'docs/fr'), { recursive: true })
  const errors = checkI18n(root)
  assert.ok(errors.includes('el idioma «fr» no está registrado en .vitepress/locales.mts'))
  assert.ok(errors.includes('falta la plantilla apps/_template/pages/fr/'))
})

test('nombres de la app: bundle y legacy_names obligatorios', () => {
  const root = copy()
  const f = join(root, 'apps/macos-file-transfer-client/app.json')
  const app = JSON.parse(readFileSync(f, 'utf8'))
  app.bundle = 'File Transfer'; app.legacy_names = [{ name: 'AMAT File Transfer' }]
  writeFileSync(f, JSON.stringify(app))
  const errors = checkI18n(root)
  assert.ok(errors.some((e) => e.includes('«bundle» debe ser el nombre del archivo .app')))
  assert.ok(errors.some((e) => e.includes('«legacy_names» debe ser una lista')))
})
