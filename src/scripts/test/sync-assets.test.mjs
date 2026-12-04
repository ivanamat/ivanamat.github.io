import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdtempSync, mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { tmpdir } from 'node:os'
import { syncAssets } from '../sync-assets.mjs'

function fixture(files) {
  const root = mkdtempSync(join(tmpdir(), 'hub-assets-'))
  for (const f of files) { mkdirSync(join(root, f, '..'), { recursive: true }); writeFileSync(join(root, f), 'x') }
  return root
}

test('copia solo formatos web y excluye source/', () => {
  const root = fixture([
    'assets/brand/svg/ia-monogram.svg', 'assets/brand/png/ia-monogram-16.png', 'assets/brand/favicon/favicon.ico',
    'assets/brand/source/ia-monogram-original.png', 'assets/brand/notas.psd', 'assets/README.md',
    'assets/apps/app-uno/icon/icon-1024.png', 'assets/apps/app-uno/screenshots/es/main-window.png',
  ])
  const copied = syncAssets(root)
  assert.deepEqual(copied, [
    'apps/app-uno/icon/icon-1024.png', 'apps/app-uno/screenshots/es/main-window.png',
    'brand/favicon/favicon.ico', 'brand/png/ia-monogram-16.png', 'brand/svg/ia-monogram.svg',
  ])
  assert.ok(!existsSync(join(root, 'docs/public/assets/brand/source')))
})

test('sin recursos no falla y el manifiesto queda sin iconos', () => {
  const root = fixture(['README.md'])
  assert.deepEqual(syncAssets(root), [])
  const manifest = JSON.parse(readFileSync(join(root, 'docs/public/site.webmanifest'), 'utf8'))
  assert.deepEqual(manifest.icons, [])
})

test('borra restos de una sincronización anterior', () => {
  const root = fixture(['assets/brand/svg/a.svg'])
  syncAssets(root)
  writeFileSync(join(root, 'docs/public/assets/brand/svg/viejo.svg'), 'x')
  syncAssets(root)
  assert.ok(!existsSync(join(root, 'docs/public/assets/brand/svg/viejo.svg')))
})
