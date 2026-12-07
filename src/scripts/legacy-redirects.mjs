#!/usr/bin/env node
// Redirecciones permanentes de /macos/ (spec catalog-site, H-37). Hasta el 7 de diciembre de 2026 las
// apps se publicaban en https://ivanamat.github.io/macos/; las copias instaladas de File Transfer, los
// enlaces externos y los buscadores siguen usando esas URL. Tras `vitepress build`, por cada página de
// apps y de privacidad se escribe en dist/macos/ una página que redirige al instante a la nueva
// (conservando consulta y ancla), con canonical a la nueva y un enlace visible. También se copian las
// imágenes a /macos/assets/. Estas rutas no se retiran nunca y no van en el sitemap.
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { isMain } from './lib/is-main.mjs'

export const ORIGIN = 'https://ivanamat.github.io'
export const LEGACY = '/macos/'

const mdFiles = (dir) =>
  existsSync(dir) ? readdirSync(dir, { recursive: true }).map(String).filter((f) => f.endsWith('.md')).map((f) => f.split('\\').join('/')) : []

/** «es/apps/x/install.md» → «/es/apps/x/install»; «es/apps/index.md» → «/es/apps/». */
const url = (rel) => `/${rel.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')}`

/** Mapa ruta antigua → ruta nueva a partir de docs/<idioma>/. */
export function legacyRedirects(docsDir) {
  const map = new Map([[LEGACY, '/']])
  const langs = readdirSync(docsDir, { withFileTypes: true }).filter((d) => d.isDirectory() && /^[a-z]{2}$/.test(d.name)).map((d) => d.name)
  for (const lang of langs) {
    // La portada del hub en cada idioma pasa a ser la portada de las apps.
    if (existsSync(join(docsDir, lang, 'apps/index.md'))) map.set(`${LEGACY}${lang}/`, `/${lang}/apps/`)
    for (const f of mdFiles(join(docsDir, lang))) {
      if (!f.startsWith('apps/') && f !== 'privacy.md') continue
      if (f === 'apps/all.md') continue // página nueva, sin URL antigua
      // El catálogo antiguo (/macos/<idioma>/apps/) es ahora «Todas las aplicaciones».
      const to = f === 'apps/index.md' && existsSync(join(docsDir, lang, 'apps/all.md')) ? `/${lang}/apps/all` : url(`${lang}/${f}`)
      map.set(`${LEGACY.slice(0, -1)}${url(`${lang}/${f}`)}`, to)
    }
  }
  return map
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function redirectPage(to) {
  const abs = `${ORIGIN}${to}`
  const lang = to.match(/^\/([a-z]{2})\//)?.[1] ?? 'en'
  return `<!DOCTYPE html>\n<html lang="${lang}"><head><meta charset="utf-8"><title>Iván Amat</title>` +
    `<link rel="canonical" href="${esc(abs)}">` +
    `<script>location.replace(${JSON.stringify(to)}+location.search+location.hash)</script>` +
    `<meta http-equiv="refresh" content="0; url=${esc(to)}">` +
    `<meta name="viewport" content="width=device-width,initial-scale=1"></head>` +
    `<body><p><a href="${esc(to)}">${esc(abs)}</a></p></body></html>\n`
}

/** Archivo de dist/ que GitHub Pages sirve para una ruta («/a/» → a/index.html, «/a/b» → a/b.html). */
export const fileFor = (path) => (path.endsWith('/') ? `${path}index.html` : `${path}.html`).slice(1)

export function writeLegacy(root) {
  const dist = join(root, '.vitepress/dist')
  if (!existsSync(join(dist, 'index.html'))) throw new Error('falta .vitepress/dist: ¿se ha compilado el sitio?')
  const map = legacyRedirects(join(root, 'docs'))
  for (const [from, to] of map) {
    const out = join(dist, fileFor(from))
    mkdirSync(dirname(out), { recursive: true })
    writeFileSync(out, redirectPage(to))
  }
  cpSync(join(dist, 'assets'), join(dist, 'macos/assets'), { recursive: true })
  return map.size
}

if (isMain(import.meta.url)) {
  const n = writeLegacy(resolve(dirname(fileURLToPath(import.meta.url)), '..'))
  console.log(`legacy-redirects: ${n} redirecciones en /macos/ y copia de /macos/assets/`)
}
