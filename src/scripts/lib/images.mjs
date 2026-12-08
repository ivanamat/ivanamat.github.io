// Imágenes de las páginas (spec site-performance, H-45): rutas WebP generadas a partir de los PNG de
// src/assets/ y tamaño de cada PNG, leído de su cabecera IHDR (sin dependencias).
import { closeSync, existsSync, openSync, readSync } from 'node:fs'
import { join, resolve } from 'node:path'

/** Carpeta de los originales: src/assets/. */
export const ASSETS_DIR = resolve(import.meta.dirname, '../../assets')

export { webpPath } from './webp-path.mjs'

/** Calidad del WebP de un PNG (ruta relativa a assets/): con pérdida en logotipos e iconos, sin pérdida en el resto. */
export function webpOptions(rel) {
  const p = rel.split('\\').join('/')
  const lossy = p.startsWith('brand/') || /^apps\/[^/]+\/icon\//.test(p)
  return lossy ? { quality: 90, effort: 6 } : { lossless: true, effort: 6 }
}

/** Ancho y alto de un PNG, o null si no es un PNG legible. */
export function pngSize(file) {
  if (!existsSync(file)) return null
  const fd = openSync(file, 'r')
  try {
    const b = Buffer.alloc(24)
    if (readSync(fd, b, 0, 24, 0) < 24) return null
    if (b.readUInt32BE(0) !== 0x89504e47 || b.toString('ascii', 12, 16) !== 'IHDR') return null
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) }
  } finally {
    closeSync(fd)
  }
}

/** Tamaño de una imagen pública /assets/…(.png|.webp) a partir de su PNG original. */
export function assetSize(src, assetsDir = ASSETS_DIR) {
  const m = typeof src === 'string' && src.match(/^\/assets\/(.+)\.(png|webp)$/i)
  return m ? pngSize(join(assetsDir, `${m[1]}.png`)) : null
}
