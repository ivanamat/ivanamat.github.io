#!/usr/bin/env node
// Comprueba que las páginas de cada app no usan nombres visibles antiguos (app.json → legacy_names)
// salvo en notas históricas: la línea debe mencionar la versión hasta la que se usó ese nombre
// (p. ej. «los creados con la versión 0.1.0 se llaman "AMAT File Transfer"»). Spec app-naming.
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { isMain } from './lib/is-main.mjs'

export function checkNaming(root) {
  const errors = []
  const appsDir = join(root, 'apps')
  const docsDir = join(root, 'docs')
  if (!existsSync(appsDir)) return errors
  const langs = readdirSync(docsDir, { withFileTypes: true }).filter((d) => d.isDirectory() && /^[a-z]{2}$/.test(d.name)).map((d) => d.name)
  for (const d of readdirSync(appsDir, { withFileTypes: true })) {
    if (!d.isDirectory() || d.name.startsWith('_')) continue
    const app = JSON.parse(readFileSync(join(appsDir, d.name, 'app.json'), 'utf8'))
    const legacy = app.legacy_names ?? []
    if (!legacy.length) continue
    for (const lang of langs) {
      const dir = join(docsDir, lang, 'apps', d.name)
      if (!existsSync(dir)) continue
      for (const file of readdirSync(dir).filter((f) => f.endsWith('.md')).sort()) {
        const lines = readFileSync(join(dir, file), 'utf8').split('\n')
        // Párrafo de cada línea (líneas seguidas sin una en blanco): la versión puede estar en otra línea
        // del mismo párrafo cuando el texto está partido.
        const paragraph = (i) => {
          let a = i, b = i
          while (a > 0 && lines[a - 1].trim()) a--
          while (b < lines.length - 1 && lines[b + 1].trim()) b++
          return lines.slice(a, b + 1).join(' ')
        }
        lines.forEach((line, i) => {
          for (const { name, until } of legacy) {
            if (line.includes(name) && !paragraph(i).includes(until))
              errors.push(`docs/${lang}/apps/${d.name}/${file}:${i + 1}: usa el nombre antiguo «${name}»; la app se llama «${app.name}» (solo se admite en una nota histórica que cite la versión ${until})`)
          }
        })
      }
    }
  }
  return errors
}

if (isMain(import.meta.url)) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
  const errors = checkNaming(root)
  if (errors.length) {
    for (const e of errors) console.error(`::error::${e}`)
    process.exit(1)
  }
  console.log('check-naming: OK')
}
