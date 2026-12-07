import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { checkNaming } from '../check-naming.mjs'

function fixture(page) {
  const root = mkdtempSync(join(tmpdir(), 'hub-naming-'))
  mkdirSync(join(root, 'apps/demo'), { recursive: true })
  writeFileSync(join(root, 'apps/demo/app.json'), JSON.stringify({ slug: 'demo', name: 'Demo', bundle: 'AMATDemo.app', legacy_names: [{ name: 'AMAT Demo', until: '0.1.0' }] }))
  mkdirSync(join(root, 'docs/es/apps/demo'), { recursive: true })
  writeFileSync(join(root, 'docs/es/apps/demo/install.md'), page)
  return root
}

test('nombre visible actual: sin errores', () => {
  assert.deepEqual(checkNaming(fixture('# Instalar Demo\n\nEl archivo es `AMATDemo.app`.\n')), [])
})

test('nombre antiguo fuera de una nota histórica: archivo y línea', () => {
  const errors = checkNaming(fixture('# Instalar\n\nAbre AMAT Demo.\n'))
  assert.equal(errors.length, 1)
  assert.match(errors[0], /^docs\/es\/apps\/demo\/install\.md:3: usa el nombre antiguo «AMAT Demo»/)
})

test('nota histórica con la versión: se admite', () => {
  assert.deepEqual(checkNaming(fixture('Hasta la versión 0.1.0 se llamaba «AMAT Demo».\n')), [])
})

test('nota histórica partida en dos líneas del mismo párrafo: se admite', () => {
  assert.deepEqual(checkNaming(fixture('Borra los elementos de la versión 0.1.0,\n«AMAT Demo».\n')), [])
  assert.equal(checkNaming(fixture('Versión 0.1.0.\n\nAbre «AMAT Demo».\n')).length, 1)
})
