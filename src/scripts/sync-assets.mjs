#!/usr/bin/env node
// Copia los recursos web de assets/ a docs/public/assets/ (ignorado por git) antes de compilar (H-13).
// Solo formatos web; nunca assets/brand/source/ (originales de trabajo) ni otros archivos.
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs'
import { dirname, extname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { isMain } from './lib/is-main.mjs'

export const WEB_EXTENSIONS = new Set(['.svg', '.png', '.jpg', '.jpeg', '.webp', '.ico'])
const EXCLUDED_DIRS = new Set(['source'])

function* walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) {
      if (!EXCLUDED_DIRS.has(entry.name)) yield* walk(full)
    } else if (WEB_EXTENSIONS.has(extname(entry.name).toLowerCase())) {
      yield full
    }
  }
}

/** Copia assets/{brand,apps} → <publicDir>/assets y escribe el manifiesto web. Devuelve las rutas copiadas. */
export function syncAssets(root, publicDir = join(root, 'docs/public')) {
  const dest = join(publicDir, 'assets')
  rmSync(dest, { recursive: true, force: true })
  const copied = []
  for (const top of ['brand', 'apps']) {
    const src = join(root, 'assets', top)
    if (!existsSync(src)) continue
    for (const file of walk(src)) {
      const rel = relative(join(root, 'assets'), file)
      mkdirSync(dirname(join(dest, rel)), { recursive: true })
      cpSync(file, join(dest, rel))
      copied.push(rel)
    }
  }
  const icon = (p) => existsSync(join(dest, p))
  const icons = [
    ['brand/favicon/icon-192.png', '192x192', 'any'],
    ['brand/favicon/icon-512.png', '512x512', 'any'],
    ['brand/favicon/icon-maskable-512.png', '512x512', 'maskable'],
  ].filter(([p]) => icon(p)).map(([p, sizes, purpose]) => ({ src: `assets/${p}`, sizes, type: 'image/png', purpose }))
  mkdirSync(publicDir, { recursive: true })
  writeFileSync(join(publicDir, 'site.webmanifest'), JSON.stringify({
    name: 'Iván Amat · macOS apps', short_name: 'macOS apps', start_url: './', scope: './',
    display: 'standalone', theme_color: '#C63F55', background_color: '#FFFFFF', icons,
  }, null, 2) + '\n')
  return copied.sort()
}

if (isMain(import.meta.url)) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
  const copied = syncAssets(root)
  console.log(`sync-assets: ${copied.length} archivos copiados a docs/public/assets/`)
}
