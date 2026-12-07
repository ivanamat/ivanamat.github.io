#!/usr/bin/env node
// Aplica en el hub un aviso «app-released» (app-release-mirroring, H-10): valida el payload, lo
// contrasta con SHA256SUMS.txt de la release del hub y actualiza apps/<slug>/app.json, el bloque de
// descarga de install.md en cada idioma y, si la versión es estable, las guías de uso.
//
// Los datos llegan por variables de entorno (nunca interpolados en el shell del workflow):
//   APP VERSION TAG ASSET SHA256 PRERELEASE PUBLISHED_AT
//   node scripts/update-app-release.mjs --sums <SHA256SUMS.txt> [--guides <carpeta con USER_GUIDE.<idioma>.md>]
//
// Escribe changed=true|false y kind=stable|prerelease|ignored en $GITHUB_OUTPUT si existe.
import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join, resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { compareSemver, isSemver, isPrereleaseVersion } from './lib/semver.mjs'
import { renderBlock, replaceBlock } from './lib/release-block.mjs'
import { GUIDE_IMAGE_NAME, UNTRANSLATED_NOTICE, guideDescription, guideImages, importGuide, mainWindowShot } from './import-guide.mjs'
import { isMain } from './lib/is-main.mjs'

export const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/
export const ASSET_RE = /^[A-Za-z0-9._-]+\.dmg$/
export const SHA_RE = /^[0-9a-f]{64}$/
export const ISO_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/

export class PayloadError extends Error {}

/** Valida el payload y devuelve la release normalizada. No ejecuta ni interpreta nada de su contenido. */
export function validatePayload(p, root) {
  const fail = (msg) => { throw new PayloadError(msg) }
  const str = (k) => (typeof p[k] === 'string' ? p[k] : fail(`falta «${k}» o no es texto`))
  const app = str('app'), version = str('version'), tag = str('tag'), asset = str('asset'), sha256 = str('sha256')
  if (!SLUG_RE.test(app)) fail('«app» no es un slug válido')
  if (!existsSync(join(root, 'apps', app, 'app.json'))) fail(`app desconocida: no existe apps/${app}/app.json`)
  if (!isSemver(version)) fail('«version» no es SemVer')
  if (tag !== `${app}-v${version}`) fail('«tag» debe ser <app>-v<version>')
  if (!ASSET_RE.test(asset)) fail('«asset» debe ser un nombre de archivo .dmg')
  if (!SHA_RE.test(sha256)) fail('«sha256» debe tener 64 caracteres hexadecimales en minúscula')
  const published_at = str('published_at')
  if (!ISO_RE.test(published_at) || Number.isNaN(Date.parse(published_at))) fail('«published_at» no es una fecha ISO 8601')
  const pre = p.prerelease
  if (typeof pre !== 'boolean' && pre !== 'true' && pre !== 'false') fail('«prerelease» debe ser booleano')
  const prerelease = pre === true || pre === 'true' || isPrereleaseVersion(version)
  return { app, prerelease, release: { version, tag, asset, sha256, published_at: new Date(published_at).toISOString().replace('.000Z', 'Z') } }
}

/** Comprueba que SHA256SUMS.txt de la release del hub contiene la suma del asset. */
export function verifySums(sumsText, asset, sha256) {
  const line = sumsText.split('\n').map((l) => l.trim().split(/\s+\*?/)).find(([, name]) => name === asset)
  if (!line) throw new PayloadError(`SHA256SUMS.txt no contiene ${asset}`)
  if (line[0].toLowerCase() !== sha256) throw new PayloadError(`el SHA-256 de ${asset} no coincide con SHA256SUMS.txt`)
}

const sameRelease = (a, b) => a && b && a.version === b.version && a.tag === b.tag && a.asset === b.asset && a.sha256 === b.sha256

/** Decide el nuevo estado de app.json. kind: stable | prerelease | ignored. */
export function nextState(app, { prerelease, release }) {
  const next = structuredClone(app)
  if (prerelease) {
    if (app.stable && compareSemver(release.version, app.stable.version) <= 0) return { kind: 'ignored', app }
    if (app.prerelease && compareSemver(release.version, app.prerelease.version) < 0) return { kind: 'ignored', app }
    next.prerelease = release
    return { kind: 'prerelease', app: next }
  }
  if (app.stable && compareSemver(release.version, app.stable.version) < 0) return { kind: 'ignored', app }
  next.stable = sameRelease(app.stable, release) ? app.stable : release
  if (next.prerelease && compareSemver(next.prerelease.version, release.version) <= 0) next.prerelease = null
  return { kind: 'stable', app: next }
}

export const docLanguages = (root) =>
  readdirSync(join(root, 'docs'), { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== 'public').map((d) => d.name).sort()

function writeIfChanged(file, content, changed) {
  if (existsSync(file) && readFileSync(file, 'utf8') === content) return
  writeFileSync(file, content)
  changed.push(file)
}

/**
 * Copia las capturas de la guía de un idioma (`guide-image.<idioma>.<nombre>.png`, adjuntas a la
 * release del hub) a assets/apps/<slug>/guide/<idioma>/ (H-26).
 */
function copyGuideImages(root, slug, lang, guidesDir, changed) {
  const prefix = `guide-image.${lang}.`
  for (const file of readdirSync(guidesDir)) {
    if (!file.startsWith(prefix)) continue
    const name = file.slice(prefix.length)
    if (!GUIDE_IMAGE_NAME.test(name)) continue
    const dir = join(root, 'assets', 'apps', slug, 'guide', lang)
    const out = join(dir, name)
    const data = readFileSync(join(guidesDir, file))
    if (existsSync(out) && readFileSync(out).equals(data)) continue
    mkdirSync(dir, { recursive: true })
    writeFileSync(out, data)
    changed.push(out)
  }
}

/** Aplica el aviso ya validado. Devuelve { kind, changed: [archivos], warnings }. */
export function applyRelease(root, payload, { guidesDir } = {}) {
  const appFile = join(root, 'apps', payload.app, 'app.json')
  const current = JSON.parse(readFileSync(appFile, 'utf8'))
  const { kind, app } = nextState(current, payload)
  const changed = [], warnings = []
  if (kind === 'ignored') {
    warnings.push(`${payload.release.version} no es más reciente que la versión publicada; no se cambia nada`)
    return { kind, changed, warnings }
  }
  writeIfChanged(appFile, JSON.stringify(app, null, 2) + '\n', changed)
  for (const lang of docLanguages(root)) {
    const install = join(root, 'docs', lang, 'apps', payload.app, 'install.md')
    if (!existsSync(install)) { warnings.push(`no existe docs/${lang}/apps/${payload.app}/install.md`); continue }
    writeIfChanged(install, replaceBlock(readFileSync(install, 'utf8'), renderBlock(app, lang)), changed)
    if (kind === 'stable' && guidesDir) {
      const own = join(guidesDir, `USER_GUIDE.${lang}.md`)
      const english = join(guidesDir, 'USER_GUIDE.en.md')
      // Sin guía en este idioma: la inglesa con un aviso (H-29); sin inglesa, se conserva la actual.
      const source = existsSync(own) ? lang : lang !== 'en' && existsSync(english) && UNTRANSLATED_NOTICE[lang] ? 'en' : null
      if (source) {
        if (source !== lang) warnings.push(`la versión ${payload.release.version} no trae la guía en «${lang}»; se publica la inglesa con un aviso`)
        copyGuideImages(root, payload.app, source, guidesDir, changed)
        const out = join(root, 'docs', lang, 'apps', payload.app, 'user_guide.md')
        writeIfChanged(out, importGuide(readFileSync(source === lang ? own : english, 'utf8'), {
          slug: payload.app, description: guideDescription(app, lang), shot: mainWindowShot(root, app, lang),
          images: guideImages(root, payload.app, source), notice: source === lang ? null : UNTRANSLATED_NOTICE[lang],
        }), changed)
      } else {
        warnings.push(`la versión ${payload.release.version} no trae la guía en «${lang}»; se conserva la actual`)
      }
    }
  }
  return { kind, changed, warnings }
}

if (isMain(import.meta.url)) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
  const arg = (name) => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : undefined }
  const out = (k, v) => process.env.GITHUB_OUTPUT && appendFileSync(process.env.GITHUB_OUTPUT, `${k}=${v}\n`)
  try {
    const e = process.env
    const payload = validatePayload({
      app: e.APP, version: e.VERSION, tag: e.TAG, asset: e.ASSET, sha256: e.SHA256,
      prerelease: e.PRERELEASE, published_at: e.PUBLISHED_AT,
    }, root)
    const sums = arg('--sums')
    if (!sums) throw new PayloadError('falta --sums <SHA256SUMS.txt de la release del hub>')
    verifySums(readFileSync(sums, 'utf8'), payload.release.asset, payload.release.sha256)
    const result = applyRelease(root, payload, { guidesDir: arg('--guides') })
    for (const w of result.warnings) console.log(`::warning::${w}`)
    for (const f of result.changed) console.log(`actualizado: ${f.slice(root.length + 1)}`)
    console.log(`${payload.app} ${payload.release.version}: ${result.kind}, ${result.changed.length ? 'con cambios' : 'sin cambios'}`)
    out('changed', result.changed.length > 0)
    out('kind', result.kind)
  } catch (err) {
    console.error(`::error::${err instanceof PayloadError ? 'aviso rechazado: ' : ''}${err.message}`)
    process.exit(1)
  }
}
