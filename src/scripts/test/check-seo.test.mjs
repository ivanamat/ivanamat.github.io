import { test } from 'node:test'
import assert from 'node:assert/strict'
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { checkSeo } from '../check-seo.mjs'

const desc = 'Descripción suficientemente larga para pasar la comprobación de longitud mínima de setenta caracteres.'
function site(pages) {
  const root = mkdtempSync(join(tmpdir(), 'hub-seo-'))
  for (const [p, md] of Object.entries(pages)) {
    mkdirSync(join(root, 'docs', p, '..'), { recursive: true })
    writeFileSync(join(root, 'docs', p), md)
  }
  return root
}

test('el repo actual pasa', () => {
  assert.deepEqual(checkSeo(resolve(import.meta.dirname, '../..')), [])
})

test('falta la descripción o es demasiado corta', () => {
  const errors = checkSeo(site({
    'es/a.md': '---\ntitle: A\n---\n',
    'es/b.md': '---\ntitle: B\ndescription: Corta\n---\n',
  }))
  assert.deepEqual(errors, ['docs/es/a.md: falta «description» en el front matter', 'docs/es/b.md: la descripción tiene 5 caracteres (entre 70 y 160)'])
})

test('título repetido en el mismo idioma', () => {
  const fm = `---\ntitle: Igual\ndescription: ${desc}\n---\n`
  const errors = checkSeo(site({ 'es/a.md': fm, 'es/b.md': fm, 'en/a.md': fm }))
  assert.deepEqual(errors, ['docs/es/b.md: el título «Igual» ya lo usa docs/es/a.md'])
})

test('imágenes sin alt; las redirecciones no necesitan descripción', () => {
  const errors = checkSeo(site({
    'es/a.md': `---\ntitle: A\ndescription: ${desc}\n---\n![](x.png)\n<img src="y.png">\n\`\`\`\n![](ok-en-codigo.png)\n\`\`\`\n`,
    'es/download.md': '---\ntitle: Descargar\nlayout: page\ndownload_app: demo\n---\n',
  }))
  assert.equal(errors.length, 2)
  assert.match(errors[0], /imagen Markdown sin texto alternativo/)
  assert.match(errors[1], /<img> sin alt/)
})
