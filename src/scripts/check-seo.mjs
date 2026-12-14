#!/usr/bin/env node
// Comprobaciones de SEO sobre las páginas de docs/<idioma>/ (spec site-seo):
// - título y descripción (70–160 caracteres) en el front matter de cada página indexable;
// - títulos únicos dentro de cada idioma;
// - texto alternativo en todas las imágenes (Markdown y HTML).
// Las páginas con download_app (redirecciones, noindex) solo necesitan título.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { isMain } from './lib/is-main.mjs'

const MIN = 70, MAX = 160

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? (d.name === 'public' ? [] : walk(join(dir, d.name))) : d.name.endsWith('.md') ? [join(dir, d.name)] : [])
}

export function frontmatter(md) {
  const m = md.match(/^---\n([\s\S]*?)\n---/)
  const fm = {}
  if (!m) return fm
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([A-Za-z_]+):\s*(.*)$/)
    if (kv) fm[kv[1]] = kv[2].replace(/^"(.*)"$/, '$1').replace(/^'(.*)'$/, '$1').trim()
  }
  return fm
}

export function checkSeo(root) {
  const errors = []
  const docs = join(root, 'docs')
  const langs = readdirSync(docs, { withFileTypes: true }).filter((d) => d.isDirectory() && /^[a-z]{2}$/.test(d.name)).map((d) => d.name)
  for (const lang of langs) {
    const titles = new Map()
    for (const file of walk(join(docs, lang)).sort()) {
      const rel = relative(root, file)
      const md = readFileSync(file, 'utf8')
      const fm = frontmatter(md)
      if (!fm.title) errors.push(`${rel}: falta «title» en el front matter`)
      else if (titles.has(fm.title)) errors.push(`${rel}: el título «${fm.title}» ya lo usa ${titles.get(fm.title)}`)
      else titles.set(fm.title, rel)
      if (!fm.download_app) {
        const d = fm.description ?? ''
        if (!d) errors.push(`${rel}: falta «description» en el front matter`)
        else if (d.length < MIN || d.length > MAX) errors.push(`${rel}: la descripción tiene ${d.length} caracteres (entre ${MIN} y ${MAX})`)
      }
      // Publicaciones (home-and-posts): fecha AAAA-MM-DD e imágenes existentes en assets/.
      if (/\/posts\/(?!index\.md$)[^/]+\.md$/.test(rel)) {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(fm.date ?? '')) errors.push(`${rel}: falta la fecha (date: "AAAA-MM-DD")`)
        if (fm.image && !existsSync(join(root, fm.image.replace(/^\//, '')))) errors.push(`${rel}: no existe la imagen ${fm.image}`)
        // Tarjeta del listado (H-58): captura y aplicación existentes.
        if (fm.cover && !existsSync(join(root, fm.cover.replace(/^\//, '')))) errors.push(`${rel}: no existe la captura ${fm.cover}`)
        if (fm.app && !existsSync(join(root, 'apps', fm.app, 'app.json'))) errors.push(`${rel}: no existe la aplicación ${fm.app}`)
      }
      // Imágenes sin texto alternativo (fuera de bloques de código).
      const body = md.replace(/```[\s\S]*?```/g, '')
      for (const m of body.matchAll(/!\[\s*\]\(/g)) errors.push(`${rel}: imagen Markdown sin texto alternativo (${m.index})`)
      for (const m of body.matchAll(/<img\b[^>]*>/g)) {
        if (!/\balt="[^"]+"/.test(m[0])) errors.push(`${rel}: <img> sin alt: ${m[0].slice(0, 80)}`)
      }
    }
  }
  return errors
}

if (isMain(import.meta.url)) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
  const errors = checkSeo(root)
  if (errors.length) {
    for (const e of errors) console.error(`::error::${e}`)
    process.exit(1)
  }
  console.log('check-seo: OK')
}
