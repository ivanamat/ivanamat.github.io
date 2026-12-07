import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { cpSync, mkdtempSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { applyRelease, validatePayload, verifySums, PayloadError, nextState } from '../update-app-release.mjs'

const repo = resolve(import.meta.dirname, '../..')
const slug = 'macos-file-transfer-client'
const sha = (c) => c.repeat(64)

function hub() {
  const root = mkdtempSync(join(tmpdir(), 'hub-release-'))
  for (const p of ['apps', 'docs']) cpSync(join(repo, p), join(root, p), { recursive: true })
  return root
}
const payload = (over = {}) => {
  const version = over.version ?? '1.2.0'
  return { app: slug, version, tag: `${slug}-v${version}`, asset: `AMAT-File-Transfer-${version}.dmg`, sha256: sha('a'),
    prerelease: false, published_at: '2027-01-15T10:00:00Z', ...over }
}
const appJson = (root) => JSON.parse(readFileSync(join(root, 'apps', slug, 'app.json'), 'utf8'))
const install = (root, l) => readFileSync(join(root, 'docs', l, 'apps', slug, 'install.md'), 'utf8')

test('nueva versión estable: app.json, bloques de descarga y guías', () => {
  const root = hub()
  const guides = mkdtempSync(join(tmpdir(), 'guides-'))
  writeFileSync(join(guides, 'USER_GUIDE.es.md'), '# Guía 1.2\n\n> Documento vivo. Interno.\n\n## 1. Uno\n')
  writeFileSync(join(guides, 'USER_GUIDE.en.md'), '# Guide 1.2\n\n## 1. One\n')
  const r = applyRelease(root, validatePayload(payload(), root), { guidesDir: guides })
  assert.equal(r.kind, 'stable')
  assert.equal(appJson(root).stable.version, '1.2.0')
  assert.equal(appJson(root).stable.tag, `${slug}-v1.2.0`)
  for (const l of ['es', 'en']) {
    assert.match(install(root, l), /releases\/download\/macos-file-transfer-client-v1\.2\.0\/AMAT-File-Transfer-1\.2\.0\.dmg/)
    assert.ok(!install(root, l).includes('0.1.0.dmg'))
  }
  assert.match(install(root, 'es'), /\*\*Versión:\*\* 1\.2\.0 \(publicada el 2027-01-15\)/)
  const guideEs = readFileSync(join(root, 'docs/es/apps', slug, 'user_guide.md'), 'utf8')
  assert.ok(guideEs.includes('# Guía 1.2') && !guideEs.includes('Documento vivo'))
  assert.match(guideEs, /^description: "Guía de uso de File Transfer: .+"$/m)
  // app.json, seis bloques de descarga y seis guías (fr, de, pt y zh: la inglesa con aviso, H-29).
  assert.equal(r.changed.length, 13)
  assert.deepEqual(r.warnings.length, 4)
})

test('aviso repetido: sin cambios', () => {
  const root = hub()
  applyRelease(root, validatePayload(payload(), root))
  const r = applyRelease(root, validatePayload(payload(), root))
  assert.equal(r.kind, 'stable')
  assert.deepEqual(r.changed, [])
})

test('el estado vigente del repo coincide con lo que generaría el aviso real de su versión', () => {
  const root = hub()
  const { version, tag, asset, sha256, published_at } = appJson(root).stable
  const r = applyRelease(root, validatePayload({ app: slug, version, tag, asset, sha256, prerelease: false, published_at }, root))
  assert.equal(r.kind, 'stable')
  assert.deepEqual(r.changed, [])
})

test('versión antigua: no cambia nada', () => {
  const root = hub()
  applyRelease(root, validatePayload(payload(), root))
  const r = applyRelease(root, validatePayload(payload({ version: '1.1.5' }), root))
  assert.equal(r.kind, 'ignored')
  assert.deepEqual(r.changed, [])
  assert.equal(appJson(root).stable.version, '1.2.0')
})

test('prerelease más reciente: aparte, sin tocar la estable; la estable posterior la retira', () => {
  const root = hub()
  const stableBefore = appJson(root).stable.version
  const r = applyRelease(root, validatePayload(payload({ version: '2.0.0-beta.1', prerelease: true }), root))
  assert.equal(r.kind, 'prerelease')
  assert.equal(appJson(root).stable.version, stableBefore)
  assert.equal(appJson(root).prerelease.version, '2.0.0-beta.1')
  assert.match(install(root, 'en'), /\*\*Beta version:\*\* \[AMAT-File-Transfer-2\.0\.0-beta\.1\.dmg\]/)
  applyRelease(root, validatePayload(payload({ version: '2.0.0' }), root))
  assert.equal(appJson(root).stable.version, '2.0.0')
  assert.equal(appJson(root).prerelease, null)
  assert.ok(!install(root, 'en').includes('Beta version'))
})

test('prerelease no más reciente que la estable: se ignora', () => {
  assert.equal(nextState({ stable: { version: '1.0.0' }, prerelease: null }, { prerelease: true, release: { version: '1.0.0-rc.1' } }).kind, 'ignored')
})

test('guía ausente en un idioma: se publica la inglesa con un aviso en ese idioma (H-29)', () => {
  const root = hub()
  const guides = mkdtempSync(join(tmpdir(), 'guides-'))
  writeFileSync(join(guides, 'USER_GUIDE.es.md'), '# Guía\n')
  writeFileSync(join(guides, 'USER_GUIDE.en.md'), '# Guide\n\n![](../images/en/settings.png)\n')
  writeFileSync(join(guides, 'guide-image.en.settings.png'), 'png-en')
  const r = applyRelease(root, validatePayload(payload(), root), { guidesDir: guides })
  const fr = readFileSync(join(root, 'docs/fr/apps', slug, 'user_guide.md'), 'utf8')
  assert.match(fr, /^# Guide\n\n::: info Guide en anglais\n/m)
  assert.ok(fr.includes(`src="/assets/apps/${slug}/guide/en/settings.png"`))
  assert.ok(r.warnings.includes('la versión 1.2.0 no trae la guía en «zh»; se publica la inglesa con un aviso'))
})

test('sin guía inglesa: se conserva la vigente y se avisa', () => {
  const root = hub()
  const before = readFileSync(join(root, 'docs/en/apps', slug, 'user_guide.md'), 'utf8')
  const guides = mkdtempSync(join(tmpdir(), 'guides-'))
  writeFileSync(join(guides, 'USER_GUIDE.es.md'), '# Guía\n')
  const r = applyRelease(root, validatePayload(payload(), root), { guidesDir: guides })
  assert.equal(readFileSync(join(root, 'docs/en/apps', slug, 'user_guide.md'), 'utf8'), before)
  assert.ok(r.warnings.includes('la versión 1.2.0 no trae la guía en «en»; se conserva la actual'))
  assert.ok(r.warnings.includes('la versión 1.2.0 no trae la guía en «fr»; se conserva la actual'))
})

const rejects = (name, over, re) => test(`rechazo: ${name}`, () => {
  const root = hub()
  assert.throws(() => validatePayload(payload(over), root), (e) => e instanceof PayloadError && re.test(e.message))
})
rejects('app desconocida', { app: 'no-existe', tag: 'no-existe-v1.2.0' }, /app desconocida/)
rejects('slug con recorrido de rutas', { app: '../apps', tag: '../apps-v1.2.0' }, /slug/)
rejects('inyección en version', { version: '1.0.0; rm -rf /' }, /SemVer/)
rejects('inyección en asset', { asset: '$(curl evil).dmg' }, /asset/)
rejects('tag incoherente', { tag: 'otra-app-v1.2.0' }, /tag/)
rejects('sha256 en mayúsculas', { sha256: sha('A') }, /sha256/)
rejects('sha256 corto', { sha256: 'abc' }, /sha256/)
rejects('fecha no válida', { published_at: 'ayer' }, /published_at/)
rejects('prerelease no booleano', { prerelease: 'quizá' }, /prerelease/)
rejects('campo ausente', { asset: undefined }, /asset/)

test('SHA256SUMS.txt: coincide, no coincide o no contiene el asset', () => {
  const sums = `${sha('a')}  AMAT-File-Transfer-1.2.0.dmg\n`
  verifySums(sums, 'AMAT-File-Transfer-1.2.0.dmg', sha('a'))
  assert.throws(() => verifySums(sums, 'AMAT-File-Transfer-1.2.0.dmg', sha('b')), /no coincide/)
  assert.throws(() => verifySums(sums, 'otro.dmg', sha('a')), /no contiene/)
})

test('CLI: datos por entorno, salida para GitHub Actions y error claro', () => {
  const root = hub()
  mkdirSync(join(root, 'scripts'), { recursive: true })
  cpSync(join(repo, 'scripts'), join(root, 'scripts'), { recursive: true })
  const sums = join(root, 'sums.txt'); writeFileSync(sums, `${sha('a')}  AMAT-File-Transfer-1.2.0.dmg\n`)
  const ghout = join(root, 'gh-output.txt'); writeFileSync(ghout, '')
  const p = payload()
  const env = { ...process.env, GITHUB_OUTPUT: ghout, APP: p.app, VERSION: p.version, TAG: p.tag, ASSET: p.asset,
    SHA256: p.sha256, PRERELEASE: 'false', PUBLISHED_AT: p.published_at }
  const ok = spawnSync('node', [join(root, 'scripts/update-app-release.mjs'), '--sums', sums], { env, encoding: 'utf8' })
  assert.equal(ok.status, 0, ok.stderr)
  assert.match(readFileSync(ghout, 'utf8'), /changed=true\nkind=stable/)
  const bad = spawnSync('node', [join(root, 'scripts/update-app-release.mjs'), '--sums', sums], { env: { ...env, APP: 'x;y' }, encoding: 'utf8' })
  assert.equal(bad.status, 1)
  assert.match(bad.stderr, /::error::aviso rechazado: «app» no es un slug válido/)
})

test('las capturas de la guía se copian a assets y la guía las enlaza (H-26)', () => {
  const root = hub()
  const guides = mkdtempSync(join(tmpdir(), 'guides-'))
  writeFileSync(join(guides, 'USER_GUIDE.es.md'), '# Guía\n\n## 9. Ajustes\n\n![](../images/es/settings.png)\n')
  writeFileSync(join(guides, 'USER_GUIDE.en.md'), '# Guide\n\n## 9. Settings\n\n![](../images/en/settings.png)\n')
  writeFileSync(join(guides, 'guide-image.es.settings.png'), 'png-es')
  writeFileSync(join(guides, 'guide-image.en.settings.png'), 'png-en')
  writeFileSync(join(guides, 'guide-image.es.Mal Nombre.png'), 'x')
  applyRelease(root, validatePayload(payload(), root), { guidesDir: guides })
  for (const l of ['es', 'en']) {
    assert.equal(readFileSync(join(root, 'assets/apps', slug, 'guide', l, 'settings.png'), 'utf8'), `png-${l}`)
    const page = readFileSync(join(root, 'docs', l, 'apps', slug, 'user_guide.md'), 'utf8')
    assert.ok(page.includes(`src="/assets/apps/${slug}/guide/${l}/settings.png"`))
  }
  const again = applyRelease(root, validatePayload(payload({ version: '1.2.1' }), root), { guidesDir: guides })
  assert.ok(!again.changed.some((f) => f.endsWith('.png')))
})
