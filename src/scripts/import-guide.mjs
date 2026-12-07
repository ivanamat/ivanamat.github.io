#!/usr/bin/env node
// Importa la guía de uso de un repo privado (docs/<idioma>/USER_GUIDE.md) como página del hub, y sanea
// las notas de versión (H-09, H-12; app-release-mirroring: «Sincronización de las guías», «Notas saneadas»).
//
//   node scripts/import-guide.mjs guide <slug> <idioma> <entrada.md> <salida.md>
//   node scripts/import-guide.mjs notes <slug> <entrada.md> <salida.md> [idioma de las notas, es]
//
// Reglas:
// - Front matter con el título (el H1) y el esquema de la página; se quita el aviso interno de
//   «documento vivo».
// - Enlaces a la instalación del README → página de instalación del hub (#gatekeeper si es la de
//   versiones sin firmar). Elementos de lista que solo enlazan a «compilar» → se eliminan (el código
//   es privado). Cualquier otro enlace relativo, o al repo privado, → su texto. Imágenes relativas: las
//   de la guía (`../images/<idioma>/<nombre>.png`) que el publicador ha copiado a
//   assets/apps/<slug>/guide/<idioma>/ → esa copia del hub (H-26); el resto → se quitan.
// - Anclas internas (#…) del formato de GitHub → ids de VitePress.
// - Los bloques de código no se tocan.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { isMain } from './lib/is-main.mjs'

export const HUB_URL = 'https://ivanamat.github.io/macos'
export const OWNER = 'ivanamat'

/** Mismo algoritmo que VitePress (slugify de .vitepress/dist/node). */
export function vitepressSlug(str) {
  return str.normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[\u0000-\u001f]/g, '')
    .replace(/[\s~`!@#$%^&*()\-_+=[\]{}|\;:"'“”‘’<>,.?/]+/g, '-').replace(/-{2,}/g, '-')
    .replace(/^-+|-+$/g, '').replace(/^(\d)/, '_$1').toLowerCase()
}

/** Algoritmo de anclas de GitHub (github-slugger): minúsculas, sin puntuación, espacios → guiones. */
export function githubSlug(str) {
  return str.toLowerCase().trim().replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, '').replace(/ /g, '-')
}

const plainHeading = (h) => h.replace(/\s*\{#[^}]+\}\s*$/, '').replace(/[*_`]/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').trim()

/** Divide en segmentos de texto y de código (los bloques ``` y ~~~ no se transforman). */
function splitCode(md) {
  const parts = []
  const re = /^(```|~~~)[^\n]*\n[\s\S]*?^\1[ \t]*$/gm
  let last = 0, m
  while ((m = re.exec(md))) {
    parts.push({ code: false, text: md.slice(last, m.index) }, { code: true, text: m[0] })
    last = m.index + m[0].length
  }
  parts.push({ code: false, text: md.slice(last) })
  return parts
}

const isPrivateRepoUrl = (url, slug) =>
  new RegExp(`^https?://github\\.com/${OWNER}/${slug}(?:[/#?]|$)`, 'i').test(url)
const isRelative = (url) => !/^[a-z][a-z0-9+.-]*:/i.test(url) && !url.startsWith('#') && !url.startsWith('//')

/** Ruta dentro del repo privado (sin dominio, rama ni ../), o null si es un enlace externo. */
function privatePath(url, slug) {
  if (isPrivateRepoUrl(url, slug)) return url.replace(/^https?:\/\/github\.com\/[^/]+\/[^/]+\/?(?:(?:blob|tree)\/[^/]+\/?)?/i, '')
  return isRelative(url) ? url.replace(/^(\.\.?\/)+/, '') : null
}

/** Destino del README del repo privado (ancla en minúsculas), o null si no apunta al README. */
function readmeTarget(url, slug) {
  const path = privatePath(url, slug)
  if (path === null) return null
  const [file, anchor = ''] = path.split('#')
  // La raíz del repo (p. ej. https://github.com/ivanamat/<slug>) muestra el README.
  if (file !== '' && !/(^|\/)README(\.md)?$/i.test(file)) return null
  return decodeURIComponent(anchor).toLowerCase()
}

const isGuidePath = (url, slug) => {
  const path = privatePath(url, slug)
  return path !== null && /(^|\/)USER_GUIDE(\.[a-z]{2})?\.md(#.*)?$/i.test(path)
}

/**
 * Transforma los enlaces de un fragmento de texto.
 * @param installHref destino de la instalación (relativo en la guía, absoluto en las notas)
 */
function rewriteLinks(text, { slug, installHref, guideHref, anchors, images = () => null }) {
  // 1. Elementos de lista que solo contienen un enlace a «compilar» del README → fuera.
  text = text.replace(/^[ \t]*[-*+][ \t]+\[[^\]]*\]\(([^)\s]+)\)[ \t]*\n/gm, (line, url) => {
    const t = readmeTarget(url, slug)
    return t !== null && /compil|build/.test(t) ? '' : line
  })
  // 2. Imágenes relativas o del repo privado → fuera (con su texto alternativo, si lo hay).
  //    Las capturas de la guía que tiene el hub se muestran desde su copia (H-26).
  text = text.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g, (all, alt, url) => {
    if (!isRelative(url) && !isPrivateRepoUrl(url, slug)) return all
    const src = isRelative(url) ? images(url) : null
    if (src) return `<img class="screenshot" src="${src}" alt="${alt.replace(/"/g, '&quot;')}" />`
    return alt ? `*${alt}*` : ''
  })
  // 3. Enlaces.
  return text.replace(/(?<!!)\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g, (all, label, url) => {
    if (url.startsWith('#')) {
      const target = decodeURIComponent(url.slice(1))
      return anchors.has(target) ? `[${label}](#${anchors.get(target)})` : all
    }
    if (isGuidePath(url, slug)) return `[${label}](${guideHref})`
    const t = readmeTarget(url, slug)
    if (t !== null) {
      if (/sin-firmar|unsigned|gatekeeper|bloque|block/.test(t)) return `[${label}](${installHref}#gatekeeper)`
      if (t === '' || /instal/.test(t)) return `[${label}](${installHref})`
      return label
    }
    if (isRelative(url) || isPrivateRepoUrl(url, slug)) return label
    return all
  })
}

/** Mapa ancla de GitHub → id de VitePress de todos los encabezados. */
function headingAnchors(md) {
  const map = new Map()
  for (const part of splitCode(md)) {
    if (part.code) continue
    for (const m of part.text.matchAll(/^#{1,6}[ \t]+(.+?)[ \t]*#*[ \t]*$/gm)) {
      const explicit = m[1].match(/\{#([^}]+)\}\s*$/)
      const text = plainHeading(m[1])
      map.set(githubSlug(text), explicit ? explicit[1] : vitepressSlug(text))
    }
  }
  return map
}

function transform(md, opts) {
  const anchors = headingAnchors(md)
  return splitCode(md).map((p) => (p.code ? p.text : rewriteLinks(p.text, { ...opts, anchors }))).join('')
}

const LIVING_DOC = /^>[^\n]*(documento vivo|living document)[^\n]*\n(?:>[^\n]*\n)*\n?/im

/** Descripción SEO de la guía de uso a partir de app.json (nombre y resumen en ese idioma). */
export function guideDescription(app, lang) {
  const summary = app?.summary?.[lang]
  if (!summary) return undefined
  return lang === 'es' ? `Guía de uso de ${app.name}: ${summary}` : `${app.name} user guide: ${summary}`
}

/**
 * Captura de la ventana principal para la guía de un idioma: la de ese idioma o, si no existe, la
 * española (la interfaz de la app solo está en español por ahora). null si no hay ninguna.
 */
export function mainWindowShot(root, app, lang) {
  for (const l of [lang, 'es']) {
    if (!existsSync(resolve(root, 'assets', 'apps', app.slug, 'screenshots', l, 'main-window.png'))) continue
    const alt = lang === 'es'
      ? `Ventana principal de ${app.name} con conexiones guardadas en la barra lateral`
      : `${app.name} main window with saved connections in the sidebar${l === 'es' ? ' (Spanish interface)' : ''}`
    return { src: `/assets/apps/${app.slug}/screenshots/${l}/main-window.png`, alt }
  }
  return null
}

/** Nombre de archivo admitido para una captura de la guía: minúsculas, cifras y guiones, `.png`. */
export const GUIDE_IMAGE_NAME = /^[a-z0-9][a-z0-9-]*\.png$/

/**
 * Resuelve las capturas de una guía (`../images/<idioma>/<nombre>.png`) a su copia en el hub
 * (`/assets/apps/<slug>/guide/<idioma>/<nombre>.png`), si existe. null si no está.
 */
export function guideImages(root, slug, lang) {
  return (url) => {
    const m = url.match(/^(?:\.\.?\/)*images\/([A-Za-z-]+)\/([^/]+)$/)
    if (!m || m[1] !== lang || !GUIDE_IMAGE_NAME.test(m[2])) return null
    const rel = `apps/${slug}/guide/${lang}/${m[2]}`
    return existsSync(resolve(root, 'assets', rel)) ? `/assets/${rel}` : null
  }
}

/** Sustituye los diagramas ASCII de ventanas (bloques de código con ┌ … └) por la captura real. */
export function replaceWindowDiagrams(md, shot) {
  if (!shot) return md
  const img = `<img class="screenshot" src="${shot.src}" alt="${shot.alt.replace(/"/g, '&quot;')}" width="903" />`
  return md.replace(/^```[a-z]*\n([\s\S]*?)^```[ \t]*$/gm, (block, code) => (/[┌╭]/.test(code) && /[└╰]/.test(code) ? img : block))
}

export function importGuide(md, { slug, description, shot = null, images = () => null }) {
  md = md.replace(/\r\n/g, '\n').replace(/^﻿/, '')
  const h1 = md.match(/^#[ \t]+(.+)$/m)
  const title = h1 ? plainHeading(h1[1]) : slug
  // El aviso interno solo se quita si está antes de la primera sección.
  const firstH2 = md.search(/^##[ \t]/m)
  const head = firstH2 < 0 ? md : md.slice(0, firstH2)
  md = head.replace(LIVING_DOC, '') + (firstH2 < 0 ? '' : md.slice(firstH2))
  md = replaceWindowDiagrams(md, shot)
  const body = transform(md, { slug, installHref: './install', guideHref: './user_guide', images }).replace(/\n{3,}/g, '\n\n').trim()
  const fm = ['---', `title: ${JSON.stringify(title)}`, ...(description ? [`description: ${JSON.stringify(description)}`] : []),
    'outline: [2, 3]', 'editLink: false',
    `# Importada automáticamente de la guía de la app; los cambios se hacen en su repo.`, '---', '']
  return fm.join('\n') + '\n' + body + '\n'
}

export function sanitizeNotes(md, { slug, lang = 'es' }) {
  md = md.replace(/\r\n/g, '\n')
  const page = (p) => `${HUB_URL}/${lang}/apps/${slug}/${p}`
  const body = transform(md, { slug, installHref: page('install'), guideHref: page('user_guide') }).trim()
  const header =
    `**Instalación / Installation:** [Español](${HUB_URL}/es/apps/${slug}/install) · ` +
    `[English](${HUB_URL}/en/apps/${slug}/install)`
  return `${header}\n\n${body}\n`
}

if (isMain(import.meta.url)) {
  const [mode, slug, ...rest] = process.argv.slice(2)
  if (mode === 'guide' && rest.length === 3) {
    const [lang, input, output] = rest
    const root = resolve(fileURLToPath(import.meta.url), '../..')
    const app = JSON.parse(readFileSync(resolve(root, 'apps', slug, 'app.json'), 'utf8'))
    writeFileSync(output, importGuide(readFileSync(input, 'utf8'), { slug, description: guideDescription(app, lang), shot: mainWindowShot(root, app, lang), images: guideImages(root, slug, lang) }))
  } else if (mode === 'notes' && (rest.length === 2 || rest.length === 3)) {
    const [input, output, lang = 'es'] = rest
    writeFileSync(output, sanitizeNotes(readFileSync(input, 'utf8'), { slug, lang }))
  } else {
    console.error('uso: import-guide.mjs guide <slug> <idioma> <entrada> <salida> | notes <slug> <entrada> <salida> [idioma]')
    process.exit(2)
  }
}
