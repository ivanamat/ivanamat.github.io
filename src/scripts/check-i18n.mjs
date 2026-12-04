#!/usr/bin/env node
// Paridad entre idiomas (site-localization): mismas páginas en docs/<idioma>/, idiomas registrados en
// .vitepress/locales.mts, textos de cada idioma en apps/*/app.json y plantilla completa.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { isMain } from './lib/is-main.mjs'

const NON_LOCALE_DIRS = new Set(['public'])

function mdFiles(dir) {
  if (!existsSync(dir)) return []
  return readdirSync(dir, { recursive: true })
    .map(String)
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.split('\\').join('/'))
    .sort()
}

/** Idiomas = carpetas de docs/ (salvo public). */
export function languages(root) {
  return readdirSync(join(root, 'docs'), { withFileTypes: true })
    .filter((d) => d.isDirectory() && !NON_LOCALE_DIRS.has(d.name))
    .map((d) => d.name)
    .sort()
}

export function checkI18n(root) {
  const errors = []
  const langs = languages(root)
  if (langs.length === 0) return ['docs/ no contiene ninguna carpeta de idioma']

  // 1. Registro en la configuración del sitio.
  const localesFile = join(root, '.vitepress/locales.mts')
  if (existsSync(localesFile)) {
    const src = readFileSync(localesFile, 'utf8')
    for (const l of langs) {
      if (!new RegExp(`^  ${l}: \\{`, 'm').test(src)) errors.push(`el idioma «${l}» no está registrado en .vitepress/locales.mts`)
    }
  }

  // 2. Mismas páginas en todos los idiomas.
  const pages = Object.fromEntries(langs.map((l) => [l, new Set(mdFiles(join(root, 'docs', l)))]))
  const all = new Set(langs.flatMap((l) => [...pages[l]]))
  for (const page of [...all].sort()) {
    for (const l of langs) if (!pages[l].has(page)) errors.push(`falta docs/${l}/${page}`)
  }

  // 3. Datos de cada app: textos en todos los idiomas y páginas presentes.
  const appsDir = join(root, 'apps')
  const slugs = existsSync(appsDir)
    ? readdirSync(appsDir, { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith('_')).map((d) => d.name)
    : []
  for (const slug of slugs) {
    const file = join(appsDir, slug, 'app.json')
    if (!existsSync(file)) { errors.push(`falta apps/${slug}/app.json`); continue }
    let app
    try { app = JSON.parse(readFileSync(file, 'utf8')) } catch (e) { errors.push(`apps/${slug}/app.json no es JSON válido: ${e.message}`); continue }
    if (app.slug !== slug) errors.push(`apps/${slug}/app.json: slug «${app.slug}» no coincide con la carpeta`)
    if (typeof app.bundle !== 'string' || !/^[^/\s]+\.app$/.test(app.bundle)) errors.push(`apps/${slug}/app.json: «bundle» debe ser el nombre del archivo .app, sin espacios`)
    if (!Array.isArray(app.legacy_names) || app.legacy_names.some((l) => typeof l?.name !== 'string' || !/^\d+\.\d+\.\d+/.test(l?.until ?? '')))
      errors.push(`apps/${slug}/app.json: «legacy_names» debe ser una lista de { name, until } (until en SemVer)`)
    for (const l of langs) {
      if (typeof app.summary?.[l] !== 'string' || !app.summary[l].trim()) errors.push(`apps/${slug}/app.json: falta summary.${l}`)
      for (const p of ['index.md', 'install.md', 'user_guide.md', 'download.md']) {
        if (!pages[l].has(`apps/${slug}/${p}`)) errors.push(`falta docs/${l}/apps/${slug}/${p}`)
      }
    }
  }
  // Páginas de apps sin app.json.
  for (const page of all) {
    const m = page.match(/^apps\/([^/]+)\//)
    if (m && !slugs.includes(m[1])) errors.push(`docs/*/${page} pertenece a una app sin apps/${m[1]}/app.json`)
  }

  // 4. Plantilla: los mismos idiomas que el sitio.
  const tpl = join(appsDir, '_template/pages')
  if (existsSync(tpl)) {
    const tplLangs = readdirSync(tpl, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort()
    for (const l of langs) if (!tplLangs.includes(l)) errors.push(`falta la plantilla apps/_template/pages/${l}/`)
    for (const l of tplLangs) if (!langs.includes(l)) errors.push(`la plantilla tiene «${l}», que no existe en docs/`)
    const tplApp = JSON.parse(readFileSync(join(appsDir, '_template/app.json'), 'utf8'))
    for (const l of langs) if (!tplApp.summary?.[l]) errors.push(`apps/_template/app.json: falta summary.${l}`)
  }
  return [...new Set(errors)]
}

if (isMain(import.meta.url)) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
  const errors = checkI18n(root)
  if (errors.length) {
    console.error(`check-i18n: ${errors.length} problema(s):\n` + errors.map((e) => `  - ${e}`).join('\n'))
    process.exit(1)
  }
  console.log(`check-i18n: OK (${languages(root).join(', ')})`)
}
