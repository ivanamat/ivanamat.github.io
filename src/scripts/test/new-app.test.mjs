import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'

const repo = resolve(import.meta.dirname, '../..')
const script = join(repo, 'scripts/new-app.sh')

function fixture() {
  const root = mkdtempSync(join(tmpdir(), 'hub-newapp-'))
  cpSync(join(repo, 'apps/_template'), join(root, 'apps/_template'), { recursive: true })
  for (const l of ['es', 'en', 'fr', 'de', 'pt', 'zh']) mkdirSync(join(root, 'docs', l), { recursive: true })
  return root
}
const run = (root, ...args) => spawnSync('bash', [script, ...args], { env: { ...process.env, HUB_ROOT: root }, encoding: 'utf8' })
const tree = (root) => readdirSync(root, { recursive: true }).sort()

test('alta correcta en todos los idiomas con el slug sustituido', () => {
  const root = fixture()
  const r = run(root, 'macos-otra-app')
  assert.equal(r.status, 0, r.stderr)
  const app = JSON.parse(readFileSync(join(root, 'apps/macos-otra-app/app.json'), 'utf8'))
  assert.equal(app.slug, 'macos-otra-app')
  assert.equal(app.name, 'Otra App')
  assert.equal(app.stable, null)
  for (const l of ['es', 'en']) {
    for (const p of ['index.md', 'install.md', 'user_guide.md', 'download.md']) {
      const f = join(root, 'docs', l, 'apps/macos-otra-app', p)
      assert.ok(existsSync(f), f)
      assert.ok(!readFileSync(f, 'utf8').includes('__'), `quedan marcadores en ${f}`)
    }
  }
})

test('nombre visible explícito', () => {
  const root = fixture()
  assert.equal(run(root, 'macos-x', 'Súper X').status, 0)
  assert.equal(JSON.parse(readFileSync(join(root, 'apps/macos-x/app.json'), 'utf8')).name, 'Súper X')
})

for (const bad of ['Otra App', 'otra_app', '-otra', 'otra--app', '_template', '']) {
  test(`slug no válido «${bad}»: falla sin crear nada`, () => {
    const root = fixture()
    const before = tree(root)
    const r = run(root, bad)
    assert.notEqual(r.status, 0)
    assert.deepEqual(tree(root), before)
  })
}

test('slug duplicado: falla sin modificar nada', () => {
  const root = fixture()
  assert.equal(run(root, 'macos-dup').status, 0)
  const before = tree(root)
  const r = run(root, 'macos-dup')
  assert.notEqual(r.status, 0)
  assert.match(r.stderr, /ya existe/)
  assert.deepEqual(tree(root), before)
})
