import { test } from 'node:test'
import assert from 'node:assert/strict'
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { checkDrift, latestStable } from '../check-release-drift.mjs'

const root = resolve(import.meta.dirname, '../..')
const slug = 'macos-file-transfer-client'
const current = JSON.parse(readFileSync(join(root, 'apps', slug, 'app.json'), 'utf8')).stable.version
const rel = (tagName, extra = {}) => ({ tagName, isPrerelease: false, isDraft: false, ...extra })

test('última estable: ignora prereleases, borradores, otros slugs y etiquetas no SemVer', () => {
  const latest = latestStable([
    rel('a-v1.2.0'), rel('a-v1.10.0'), rel('a-v2.0.0-beta.1', { isPrerelease: true }), rel('a-v3.0.0', { isDraft: true }),
    rel('a-pro-v9.0.0'), rel('a-vlatest'), rel('publisher-v1'),
  ], ['a', 'a-pro'])
  assert.deepEqual(latest, { a: '1.10.0', 'a-pro': '9.0.0' })
})

test('el repo actual está al día con su propia release', () => {
  assert.deepEqual(checkDrift(root, [rel(`${slug}-v${current}`), rel('publisher-v1.0.0')]), [])
})

test('detecta una release del hub no aplicada en el sitio', () => {
  const tmp = mkdtempSync(join(tmpdir(), 'hub-drift-'))
  cpSync(join(root, 'apps'), join(tmp, 'apps'), { recursive: true })
  const errors = checkDrift(tmp, [rel(`${slug}-v${current}`), rel(`${slug}-v99.0.0`)])
  assert.deepEqual(errors, [`${slug}: el sitio ofrece ${current} y la última release es 99.0.0`])
  const p = join(tmp, 'apps', slug, 'app.json'); const app = JSON.parse(readFileSync(p, 'utf8'))
  app.stable = null; writeFileSync(p, JSON.stringify(app))
  assert.match(checkDrift(tmp, [rel(`${slug}-v1.0.0`)])[0], /ninguna versión/)
})
