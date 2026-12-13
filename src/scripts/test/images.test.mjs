// Imágenes WebP con tamaño explícito (site-performance, H-45).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { createMarkdownRenderer } from 'vitepress'
import { assetSize, pngSize, webpOptions, webpPath } from '../lib/images.mjs'
import { heroImage, imagesPlugin, rewriteImgTags } from '../../.vitepress/images.mts'

const ASSETS = resolve(import.meta.dirname, '../../assets')
const SHOT = '/assets/apps/macos-file-transfer-client/screenshots/es/main-window.png'

test('rutas, calidad y tamaño', () => {
  assert.equal(webpPath('/assets/brand/logo/png/amat-tech-square-512.png'), '/assets/brand/logo/png/amat-tech-square-512.webp')
  assert.equal(webpPath('https://example.com/a.png'), 'https://example.com/a.png')
  assert.equal(webpOptions('brand/logo/png/amat-tech-square-512.png').quality, 90)
  assert.equal(webpOptions('apps/macos-x/icon/icon-256.png').quality, 90)
  assert.equal(webpOptions('apps/macos-x/screenshots/es/main.png').lossless, true)
  assert.deepEqual(pngSize(resolve(ASSETS, 'brand/logo/png/amat-tech-square-512.png')), { width: 512, height: 512 })
  assert.ok(assetSize(SHOT, ASSETS).width > 0)
})

test('<img> en HTML: WebP, alto proporcional, lazy y async', () => {
  const { width, height } = assetSize(SHOT, ASSETS)
  const out = rewriteImgTags(`<img class="screenshot" src="${SHOT}" alt="X" width="903" />`, ASSETS)
  assert.ok(out.includes(`src="${webpPath(SHOT)}"`))
  assert.ok(out.includes(`width="903"`) && out.includes(`height="${Math.round((903 * height) / width)}"`))
  assert.ok(out.includes('loading="lazy"') && out.includes('decoding="async"'))
  assert.equal(rewriteImgTags('<img src="https://example.com/a.png">', ASSETS), '<img src="https://example.com/a.png">')
})

test('imagen de Markdown', async () => {
  const md = await createMarkdownRenderer(resolve(import.meta.dirname, '../../docs'), { config: (m) => imagesPlugin(m, ASSETS) })
  const html = md.render(`![Captura](${SHOT})\n\n<img src="${SHOT}" alt="Y">`)
  assert.equal((html.match(/\.webp"/g) ?? []).length, 2)
  assert.equal((html.match(/loading="lazy"/g) ?? []).length, 2)
})

test('imagen principal de la portada', () => {
  const fm = { hero: { image: { src: '/assets/brand/logo/png/amat-tech-square-512.png', alt: 'AMAT' } } }
  const link = heroImage(fm, ASSETS)
  assert.deepEqual(fm.hero.image, { src: '/assets/brand/logo/png/amat-tech-square-512.webp', alt: 'AMAT', width: 512, height: 512, fetchpriority: 'high' })
  assert.equal(link[1].href, '/assets/brand/logo/png/amat-tech-square-512.webp')
  assert.equal(heroImage({ title: 'x' }, ASSETS), null)
})

test('el sitio compilado usa WebP y la portada precarga su imagen', () => {
  const dist = resolve(import.meta.dirname, '../../.vitepress/dist')
  if (!existsSync(resolve(dist, 'es/index.html'))) return // sin compilar
  const home = readFileSync(resolve(dist, 'es/index.html'), 'utf8')
  assert.match(home, /<link rel="preload" as="image" href="\/assets\/brand\/logo\/png\/amat-tech-square-512\.webp"/)
  assert.match(home, /<img[^>]*src="\/assets\/brand\/logo\/png\/amat-tech-square-512\.webp"[^>]*>/)
  const guide = readFileSync(resolve(dist, 'es/apps/macos-file-transfer-client/user_guide.html'), 'utf8')
  for (const [, src] of guide.matchAll(/<img[^>]*src="(\/assets\/[^"]+)"/g)) {
    assert.ok(src.endsWith('.webp'), src)
    assert.ok(existsSync(resolve(dist, src.slice(1))), src)
  }
})
