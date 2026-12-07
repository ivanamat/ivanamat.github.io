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
const GUIDE_TITLE = {
  es: (n) => `Guía de uso de ${n}`, en: (n) => `${n} user guide`, fr: (n) => `Guide d’utilisation de ${n}`,
  de: (n) => `${n}-Benutzerhandbuch`, pt: (n) => `Guia de uso do ${n}`, zh: (n) => `${n} 使用指南`,
}
const COLON = { fr: ' : ', zh: '：' }

export function guideDescription(app, lang) {
  const summary = app?.summary?.[lang]
  if (!summary) return undefined
  return `${(GUIDE_TITLE[lang] ?? GUIDE_TITLE.en)(app.name)}${COLON[lang] ?? ': '}${summary}`
}

/**
 * Código del sitio para la carpeta de idioma de una app (H-28): `pt-BR` → `pt`, `zh-Hans` → `zh`; los
 * códigos de dos letras no cambian. null si no se publica.
 */
export function siteLanguage(folder) {
  if (/^[a-z]{2}$/.test(folder)) return folder
  return { 'pt-BR': 'pt', 'zh-Hans': 'zh' }[folder] ?? null
}

/** Aviso al principio de una guía importada en inglés porque falta la del idioma de la página (H-29). */
export const UNTRANSLATED_NOTICE = {
  fr: '::: info Guide en anglais\nCe guide n’est pas encore traduit en français. Voici la version anglaise.\n:::',
  de: '::: info Handbuch auf Englisch\nDieses Handbuch ist noch nicht auf Deutsch verfügbar. Hier findest du die englische Version.\n:::',
  pt: '::: info Guia em inglês\nEste guia ainda não foi traduzido para o português. Esta é a versão em inglês.\n:::',
  zh: '::: info 英文指南\n本指南尚未翻译成简体中文，以下为英文版本。\n:::',
  es: '::: info Guía en inglés\nEsta guía todavía no está traducida al español. Esta es la versión en inglés.\n:::',
}

/**
 * Captura de la ventana principal para la guía de un idioma: la de ese idioma o, si no existe, la
 * española (la interfaz de la app solo está en español por ahora). null si no hay ninguna.
 */
const MAIN_WINDOW_ALT = {
  es: (n) => `Ventana principal de ${n} con conexiones guardadas en la barra lateral`,
  en: (n) => `${n} main window with saved connections in the sidebar`,
  fr: (n) => `Fenêtre principale de ${n} avec des connexions enregistrées dans la barre latérale`,
  de: (n) => `Hauptfenster von ${n} mit gespeicherten Verbindungen in der Seitenleiste`,
  pt: (n) => `Janela principal do ${n} com conexões salvas na barra lateral`,
  zh: (n) => `${n} 主窗口，边栏中有已保存的连接`,
}
const SPANISH_UI = { en: ' (Spanish interface)', fr: ' (interface en espagnol)', de: ' (spanische Oberfläche)', pt: ' (interface em espanhol)', zh: '（西班牙语界面）' }

export function mainWindowShot(root, app, lang) {
  for (const l of [lang, 'es']) {
    if (!existsSync(resolve(root, 'assets', 'apps', app.slug, 'screenshots', l, 'main-window.png'))) continue
    const alt = (MAIN_WINDOW_ALT[lang] ?? MAIN_WINDOW_ALT.en)(app.name) + (l === 'es' && lang !== 'es' ? SPANISH_UI[lang] ?? SPANISH_UI.en : '')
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
    if (!m || siteLanguage(m[1]) !== lang || !GUIDE_IMAGE_NAME.test(m[2])) return null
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

export function importGuide(md, { slug, description, shot = null, images = () => null, notice = null }) {
  md = md.replace(/\r\n/g, '\n').replace(/^﻿/, '')
  const h1 = md.match(/^#[ \t]+(.+)$/m)
  const title = h1 ? plainHeading(h1[1]) : slug
  // El aviso interno solo se quita si está antes de la primera sección.
  const firstH2 = md.search(/^##[ \t]/m)
  const head = firstH2 < 0 ? md : md.slice(0, firstH2)
  md = head.replace(LIVING_DOC, '') + (firstH2 < 0 ? '' : md.slice(firstH2))
  md = replaceWindowDiagrams(md, shot)
  let body = transform(md, { slug, installHref: './install', guideHref: './user_guide', images }).replace(/\n{3,}/g, '\n\n').trim()
  // Aviso de guía sin traducir (H-29), justo después del título.
  if (notice) body = h1 ? body.replace(/^(#[ \t]+.+\n)/m, `$1\n${notice}\n`) : `${notice}\n\n${body}`
  const fm = ['---', `title: ${JSON.stringify(title)}`, ...(description ? [`description: ${JSON.stringify(description)}`] : []),
    'outline: [2, 3]', 'editLink: false',
    `# Importada automáticamente de la guía de la app; los cambios se hacen en su repo.`, '---', '']
  return fm.join('\n') + '\n' + body + '\n'
}

export function sanitizeNotes(md, { slug, lang = 'es' }) {
  md = md.replace(/\r\n/g, '\n')
  const page = (p) => `${HUB_URL}/${lang}/apps/${slug}/${p}`
  const body = transform(md, { slug, installHref: page('install'), guideHref: page('user_guide') }).trim()
  const languages = [['es', 'Español'], ['en', 'English'], ['fr', 'Français'], ['de', 'Deutsch'], ['pt', 'Português'], ['zh', '简体中文']]
  const header = '**Instalación / Installation:** ' +
    languages.map(([code, label]) => `[${label}](${HUB_URL}/${code}/apps/${slug}/install)`).join(' · ')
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
