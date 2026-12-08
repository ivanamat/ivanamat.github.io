// Formularios de incidencias y sugerencias (issue-reporting, H-44).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { cpSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { GENERAL, appNames, appOptions, checkForms } from '../check-issue-forms.mjs'

const src = resolve(import.meta.dirname, '../..')
const forms = join(src, '../.github/ISSUE_TEMPLATE')

test('los formularios del repo coinciden con las apps registradas', () => {
  assert.deepEqual(checkForms(forms, join(src, 'apps')), [])
  const opts = appOptions(readFileSync(join(forms, 'bug_report.yml'), 'utf8'))
  assert.deepEqual(opts, [...appNames(join(src, 'apps')), GENERAL])
  assert.ok(opts.includes('File Transfer') && opts.includes('Sitemap Generator'))
})

test('detecta una app sin opción y una opción que sobra', () => {
  const root = mkdtempSync(join(tmpdir(), 'hub-forms-'))
  cpSync(forms, join(root, 'forms'), { recursive: true })
  mkdirSync(join(root, 'apps/macos-nueva'), { recursive: true })
  writeFileSync(join(root, 'apps/macos-nueva/app.json'), JSON.stringify({ name: 'Nueva' }))
  const errors = checkForms(join(root, 'forms'), join(root, 'apps'))
  assert.ok(errors.includes('bug_report.yml: falta «Nueva»'), errors.join('\n'))
  assert.ok(errors.some((e) => e.startsWith('bug_report.yml: sobra «File Transfer»')), errors.join('\n'))
})

test('new-app.sh añade la app a los dos formularios antes de «Portal web / General»', () => {
  const root = mkdtempSync(join(tmpdir(), 'hub-newapp-forms-'))
  cpSync(join(src, 'apps'), join(root, 'apps'), { recursive: true })
  for (const l of ['es', 'en', 'fr', 'de', 'pt', 'zh']) mkdirSync(join(root, 'docs', l), { recursive: true })
  cpSync(forms, join(root, 'forms'), { recursive: true })
  const r = spawnSync('bash', [join(src, 'scripts/new-app.sh'), 'macos-otra', 'Otra App'], {
    env: { ...process.env, HUB_ROOT: root, ISSUE_FORMS_DIR: join(root, 'forms') }, encoding: 'utf8',
  })
  assert.equal(r.status, 0, r.stderr)
  for (const f of ['bug_report.yml', 'feature_request.yml']) {
    const opts = appOptions(readFileSync(join(root, 'forms', f), 'utf8'))
    assert.deepEqual(opts.slice(-2), ['Otra App', GENERAL], f)
  }
  assert.deepEqual(checkForms(join(root, 'forms'), join(root, 'apps')), [])
})
