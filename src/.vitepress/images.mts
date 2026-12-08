// Imágenes de las páginas en WebP, con tamaño explícito (spec site-performance, H-45). Se aplica al
// compilar Markdown y a los datos de las páginas, no al HTML final: en la navegación interna VitePress
// pinta el contenido desde JavaScript.
import type MarkdownIt from 'markdown-it'
import { assetSize, webpPath } from '../scripts/lib/images.mjs'

const attr = (tag: string, name: string) => tag.match(new RegExp(`\\s${name}\\s*=\\s*"([^"]*)"`, 'i'))?.[1]

/** Ancho y alto para una imagen: los del PNG o, si se fija el ancho, el alto en proporción. */
export function displaySize(src: string, width: string | undefined, assetsDir: string) {
  const size = assetSize(src, assetsDir)
  if (!size) return null
  const w = width && /^\d+$/.test(width) ? Number(width) : size.width
  return { width: w, height: Math.round((w * size.height) / size.width) }
}

/** Reescribe las etiquetas <img> con src="/assets/….png": WebP, width, height, loading y decoding. */
export function rewriteImgTags(html: string, assetsDir: string): string {
  return html.replace(/<img\b[^>]*>/gi, (tag) => {
    const src = attr(tag, 'src')
    if (!src) return tag
    const size = displaySize(src, attr(tag, 'width'), assetsDir)
    if (!size) return tag
    let out = tag.replace(/(\ssrc\s*=\s*")[^"]*(")/i, `$1${webpPath(src)}$2`)
    const add = (name: string, value: string | number) => {
      if (attr(out, name) === undefined) out = out.replace(/\s*\/?>$/, (end) => ` ${name}="${value}"${end}`)
    }
    add('width', size.width)
    add('height', size.height)
    add('loading', 'lazy')
    add('decoding', 'async')
    return out
  })
}

/** Plugin de markdown-it para imágenes de Markdown y etiquetas <img> en HTML. */
export function imagesPlugin(md: MarkdownIt, assetsDir: string) {
  const image = md.renderer.rules.image!
  md.renderer.rules.image = (tokens, idx, options, env, self) => {
    const t = tokens[idx]
    const src = t.attrGet('src') ?? ''
    const size = displaySize(src, t.attrGet('width') ?? undefined, assetsDir)
    if (size) {
      t.attrSet('src', webpPath(src))
      t.attrSet('width', String(size.width))
      t.attrSet('height', String(size.height))
      if (!t.attrGet('loading')) t.attrSet('loading', 'lazy')
      t.attrSet('decoding', 'async')
    }
    return image(tokens, idx, options, env, self)
  }
  for (const rule of ['html_block', 'html_inline'] as const) {
    const original = md.renderer.rules[rule]!
    md.renderer.rules[rule] = (tokens, idx, options, env, self) => rewriteImgTags(original(tokens, idx, options, env, self), assetsDir)
  }
}

/** Imagen principal de una portada (hero.image) en WebP con tamaño y prioridad, y su precarga. */
export function heroImage(frontmatter: Record<string, any>, assetsDir: string) {
  const image = frontmatter.hero?.image
  if (!image) return null
  const src = typeof image === 'string' ? image : image.src
  const size = displaySize(src, undefined, assetsDir)
  if (!size) return null
  const webp = webpPath(src)
  frontmatter.hero.image = { ...(typeof image === 'string' ? {} : image), src: webp, width: size.width, height: size.height, fetchpriority: 'high' }
  return ['link', { rel: 'preload', as: 'image', href: webp, type: 'image/webp', fetchpriority: 'high' }] as [string, Record<string, string>]
}
