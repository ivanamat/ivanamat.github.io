#!/usr/bin/env node
// Control de desfase (spec app-release-mirroring, H-19): la versión estable de cada app en
// apps/<slug>/app.json debe ser la última release estable <slug>-vX.Y.Z publicada en el hub.
//
//   gh release list --repo ivanamat/ivanamat.github.io --limit 500 --json tagName,isPrerelease,isDraft > releases.json
//   node scripts/check-release-drift.mjs releases.json
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { compareSemver, isSemver } from './lib/semver.mjs'
import { isMain } from './lib/is-main.mjs'

/**
 * Última versión estable publicada en el hub para cada slug. Cada etiqueta se asigna al slug más largo
 * que la prefija, para no confundir «app-uno-v…» con «app-uno-pro-v…».
 */
export function latestStable(releases, slugs) {
  const bySize = [...slugs].sort((a, b) => b.length - a.length)
  const latest = {}
  for (const r of releases) {
    if (r.isDraft || r.isPrerelease || typeof r.tagName !== 'string') continue
    const slug = bySize.find((s) => r.tagName.startsWith(`${s}-v`) && isSemver(r.tagName.slice(s.length + 2)))
    if (!slug) continue
    const v = r.tagName.slice(slug.length + 2)
    if (v.includes('-')) continue
    if (!latest[slug] || compareSemver(v, latest[slug]) > 0) latest[slug] = v
  }
  return latest
}

export function checkDrift(root, releases) {
  const appsDir = join(root, 'apps')
  const apps = readdirSync(appsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('_') && existsSync(join(appsDir, d.name, 'app.json')))
    .map((d) => JSON.parse(readFileSync(join(appsDir, d.name, 'app.json'), 'utf8')))
  const latest = latestStable(releases, apps.map((a) => a.slug))
  const errors = []
  for (const app of apps) {
    const hub = latest[app.slug]
    if (!hub) continue
    const site = app.stable?.version
    if (!site || compareSemver(site, hub) < 0)
      errors.push(`${app.slug}: el sitio ofrece ${site ?? 'ninguna versión'} y la última release es ${hub}`)
  }
  return errors
}

if (isMain(import.meta.url)) {
  const file = process.argv[2]
  if (!file) { console.error('uso: check-release-drift.mjs <releases.json>'); process.exit(2) }
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
  const errors = checkDrift(root, JSON.parse(readFileSync(file, 'utf8')))
  if (errors.length) {
    for (const e of errors) console.error(`::error::${e}`)
    process.exit(1)
  }
  console.log('check-release-drift: OK (el sitio ofrece la última versión estable de cada app)')
}
