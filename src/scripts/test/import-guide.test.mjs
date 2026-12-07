import { test } from 'node:test'
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { guideImages, importGuide, sanitizeNotes, siteLanguage, vitepressSlug, githubSlug } from '../import-guide.mjs'

const slug = 'macos-file-transfer-client'

// Fragmentos reales de docs/USER_GUIDE.md (v0.1.0) del repo de File Transfer.
const guide = `# Guía de uso de AMAT File Transfer

> Documento vivo. Se actualiza obligatoriamente cada vez que se añade o modifica una función (ver
> \`openspec/AGENTS.md\` §3). Refleja la versión indicada en el archivo \`VERSION\` del repositorio.

AMAT File Transfer es un cliente nativo de macOS.

## Índice

1. [Requisitos e instalación](#1-requisitos-e-instalación)
4. [Explorador de archivos](#4-explorador-de-archivos-ftp-sftp-webdav-webdavs)
5. [Transferencias: paralelismo, progreso y listas](#5-transferencias-paralelismo-progreso-y-listas)

## 1. Requisitos e instalación

- macOS 15 Sequoia o posterior, en un Mac con Apple Silicon o Intel.
- Para instalar desde una release o compilar desde el código, sigue el [README](../README.md):
  - [Instalar una versión publicada](../README.md#instalar-una-versión-publicada)
  - [Instalar una versión sin firmar](../README.md#instalar-una-versión-sin-firmar)
  - [Compilar desde el código](../README.md#compilar-e-instalar-desde-el-código)

## 4. Explorador de archivos (FTP, SFTP, WebDAV, WebDAVS)

Ver la [arquitectura](../docs/ARCHITECTURE.md) y la [web de Apple](https://support.apple.com/es-es).

![Captura](../assets/screenshots/main.png)

\`\`\`sh
# El código no se toca: [README](../README.md)
xattr -cr /Applications/AMATFileTransfer.app
\`\`\`

## 5. Transferencias: paralelismo, progreso y listas

| Problema | Solución |
|---|---|
| «No se puede abrir…» | Ver [Instalar una versión sin firmar](../README.md#instalar-una-versión-sin-firmar). |
`

test('slugs: VitePress quita tildes y antepone _ a los números; GitHub los conserva', () => {
  assert.equal(vitepressSlug('1. Requisitos e instalación'), '_1-requisitos-e-instalacion')
  assert.equal(githubSlug('1. Requisitos e instalación'), '1-requisitos-e-instalación')
  assert.equal(githubSlug('4. Explorador de archivos (FTP, SFTP, WebDAV, WebDAVS)'), '4-explorador-de-archivos-ftp-sftp-webdav-webdavs')
  assert.equal(githubSlug('Panel «Transferencias»'), 'panel-transferencias')
})

test('guía: front matter, sin aviso interno y título del H1', () => {
  const out = importGuide(guide, { slug })
  assert.match(out, /^---\ntitle: "Guía de uso de AMAT File Transfer"\noutline: \[2, 3\]\n/)
  assert.ok(!out.includes('Documento vivo'))
  assert.ok(!out.includes('openspec'))
  assert.ok(out.includes('# Guía de uso de AMAT File Transfer'))
})

test('guía: anclas de GitHub → ids de VitePress', () => {
  const out = importGuide(guide, { slug })
  assert.ok(out.includes('[Requisitos e instalación](#_1-requisitos-e-instalacion)'))
  assert.ok(out.includes('[Explorador de archivos](#_4-explorador-de-archivos-ftp-sftp-webdav-webdavs)'))
  assert.ok(out.includes('(#_5-transferencias-paralelismo-progreso-y-listas)'))
})

test('guía: enlaces al README → instalación del hub; compilar fuera; resto relativo → texto', () => {
  const out = importGuide(guide, { slug })
  assert.ok(out.includes('sigue el [README](./install):'))
  assert.ok(out.includes('[Instalar una versión publicada](./install)'))
  assert.ok(out.includes('[Instalar una versión sin firmar](./install#gatekeeper)'))
  assert.ok(!out.includes('Compilar desde el código'))
  assert.ok(out.includes('Ver la arquitectura y la [web de Apple](https://support.apple.com/es-es).'))
  assert.ok(out.includes('Ver [Instalar una versión sin firmar](./install#gatekeeper). |'))
  const outsideCode = out.replace(/```[\s\S]*?```/g, '')
  assert.ok(!outsideCode.includes('../'))
  assert.ok(!out.includes('screenshots/main.png'))
  assert.ok(out.includes('*Captura*'))
})

test('guía: los bloques de código no se tocan', () => {
  const out = importGuide(guide, { slug })
  assert.ok(out.includes('# El código no se toca: [README](../README.md)\nxattr -cr'))
})

test('guía: un ancla explícita {#id} se respeta', () => {
  const out = importGuide('# G\n\n[x](#si-bloquea)\n\n## Si bloquea {#gatekeeper}\n', { slug })
  assert.ok(out.includes('[x](#gatekeeper)'))
})

test('notas: cabecera de instalación y sin enlaces al repo privado', () => {
  const notes = `- **Documentación:** [guía de uso](https://github.com/ivanamat/${slug}/blob/v0.1.0/docs/USER_GUIDE.md), [arquitectura](https://github.com/ivanamat/${slug}/blob/v0.1.0/docs/ARCHITECTURE.md) y cómo instalar.
   Solo es necesario la primera vez. Más detalles en el [README](https://github.com/ivanamat/${slug}/blob/v0.1.0/README.md#instalar-una-versión-sin-firmar).
[README](https://github.com/ivanamat/${slug}/blob/main/README.md) · [Swift](https://swift.org)`
  const out = sanitizeNotes(notes, { slug })
  assert.match(out, /^\*\*Instalación \/ Installation:\*\* \[Español\]\(https:\/\/ivanamat\.github\.io\/macos\/es\/apps\/macos-file-transfer-client\/install\)/)
  assert.ok(out.includes('[guía de uso](https://ivanamat.github.io/macos/es/apps/macos-file-transfer-client/user_guide)'))
  assert.ok(out.includes(', arquitectura y cómo'))
  assert.ok(out.includes('[README](https://ivanamat.github.io/macos/es/apps/macos-file-transfer-client/install#gatekeeper)'))
  assert.ok(out.includes('[Swift](https://swift.org)'))
  assert.ok(!new RegExp(`github\\.com/ivanamat/${slug}`).test(out))
})

test('notas: enlace al README sin ancla → instalación', () => {
  const out = sanitizeNotes(`[README](https://github.com/ivanamat/${slug})`, { slug, lang: 'en' })
  assert.ok(out.includes('[README](https://ivanamat.github.io/macos/en/apps/macos-file-transfer-client/install)'))
})

test('los diagramas ASCII de ventanas se sustituyen por la captura; el resto del código se conserva', async () => {
  const { importGuide } = await import('../import-guide.mjs')
  const md = '# Guía\n\n## 2. Ventana\n\n```\n┌──┐\n│ a │\n└──┘\n```\n\n```sh\nxattr -cr /Applications/X.app\n```\n'
  const out = importGuide(md, { slug: 'x', shot: { src: '/assets/apps/x/screenshots/es/main-window.png', alt: 'Ventana "principal"' } })
  assert.ok(!out.includes('┌'))
  assert.ok(out.includes('<img class="screenshot" src="/assets/apps/x/screenshots/es/main-window.png" alt="Ventana &quot;principal&quot;"'))
  assert.ok(out.includes('xattr -cr /Applications/X.app'))
  assert.ok(importGuide(md, { slug: 'x' }).includes('┌'))
})

test('capturas de la guía: se muestran desde la copia del hub y el resto se quita (H-26)', () => {
  const md = '# Guía\n\n## 9. Ajustes\n\n![](../images/es/settings.png)\n\n![Otra](../images/es/missing.png)\n\n![](../images/en/settings.png)\n'
  const images = (url) => (url === '../images/es/settings.png' ? `/assets/apps/${slug}/guide/es/settings.png` : null)
  const out = importGuide(md, { slug, images })
  assert.match(out, new RegExp(`<img class="screenshot" src="/assets/apps/${slug}/guide/es/settings\\.png" alt="" />`))
  assert.ok(out.includes('*Otra*'))
  assert.ok(!out.includes('../images/'))
})

test('códigos de idioma de las apps → códigos del sitio (H-28)', () => {
  assert.equal(siteLanguage('fr'), 'fr')
  assert.equal(siteLanguage('pt-BR'), 'pt')
  assert.equal(siteLanguage('zh-Hans'), 'zh')
  assert.equal(siteLanguage('es-MX'), null)
  assert.equal(siteLanguage('zh-Hant'), null)
})

test('capturas de una guía con carpeta regional (pt-BR) en la página pt', () => {
  const resolveImage = guideImages(resolve(import.meta.dirname, '../..'), 'macos-file-transfer-client', 'pt')
  assert.equal(resolveImage('../images/pt-BR/settings.png'), '/assets/apps/macos-file-transfer-client/guide/pt/settings.png')
  assert.equal(resolveImage('../images/es/settings.png'), null)
})

test('notas: enlaces de instalación en los seis idiomas', () => {
  const out = sanitizeNotes('Notas.', { slug: 'macos-x' })
  for (const l of ['es', 'en', 'fr', 'de', 'pt', 'zh']) assert.ok(out.includes(`/macos/${l}/apps/macos-x/install)`), l)
})
