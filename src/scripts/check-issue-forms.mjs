#!/usr/bin/env node
// Formularios de incidencias y sugerencias (spec issue-reporting, H-44). Comprueba que el desplegable
// «app» de cada formulario de .github/ISSUE_TEMPLATE/ ofrece el nombre visible de cada app de
// src/apps/*/app.json (sin _template) y, al final, «Portal web / General», y que no se admiten issues en blanco.
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { isMain } from './lib/is-main.mjs'

export const FORMS = ['bug_report.yml', 'feature_request.yml']
export const GENERAL = 'Portal web / General'

/** Nombres visibles de las apps registradas, por orden de slug. */
export function appNames(appsDir) {
  return readdirSync(appsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('_') && existsSync(join(appsDir, d.name, 'app.json')))
    .map((d) => d.name)
    .sort()
    .map((slug) => JSON.parse(readFileSync(join(appsDir, slug, 'app.json'), 'utf8')).name)
}

/** Opciones del desplegable `id: app` de un formulario YAML. */
export function appOptions(yaml) {
  const lines = yaml.split('\n')
  const start = lines.findIndex((l) => /^\s*id:\s*app\s*$/.test(l))
  if (start < 0) return null
  const opt = lines.findIndex((l, i) => i > start && /^\s*options:\s*$/.test(l))
  if (opt < 0) return null
  const indent = lines[opt].match(/^\s*/)[0].length
  const out = []
  for (const l of lines.slice(opt + 1)) {
    if (!l.trim()) continue
    const m = l.match(/^(\s*)-\s*(.*)$/)
    if (!m || m[1].length <= indent) break
    out.push(m[2].trim().replace(/^"(.*)"$/, '$1').replace(/^'(.*)'$/, '$1'))
  }
  return out
}

/** Errores de los formularios frente a las apps registradas. */
export function checkForms(formsDir, appsDir) {
  const expected = [...appNames(appsDir), GENERAL]
  const errors = []
  for (const form of FORMS) {
    const file = join(formsDir, form)
    if (!existsSync(file)) {
      errors.push(`${form}: no existe`)
      continue
    }
    const got = appOptions(readFileSync(file, 'utf8'))
    if (!got) {
      errors.push(`${form}: no tiene el desplegable «app»`)
      continue
    }
    for (const name of expected) if (!got.includes(name)) errors.push(`${form}: falta «${name}»`)
    for (const name of got) if (!expected.includes(name)) errors.push(`${form}: sobra «${name}» (no hay ninguna app con ese nombre)`)
    if (got.at(-1) !== GENERAL) errors.push(`${form}: «${GENERAL}» debe ser la última opción`)
    if (new Set(got).size !== got.length) errors.push(`${form}: hay opciones repetidas`)
  }
  const config = join(formsDir, 'config.yml')
  if (!existsSync(config) || !/^blank_issues_enabled:\s*false\s*$/m.test(readFileSync(config, 'utf8'))) {
    errors.push('config.yml: debe tener blank_issues_enabled: false')
  }
  return errors
}

if (isMain(import.meta.url)) {
  const src = resolve(dirname(fileURLToPath(import.meta.url)), '..')
  const errors = checkForms(join(src, '../.github/ISSUE_TEMPLATE'), join(src, 'apps'))
  if (errors.length) {
    for (const e of errors) console.error(`check-issue-forms: ${e}`)
    process.exit(1)
  }
  console.log(`check-issue-forms: OK (${[...appNames(join(src, 'apps')), GENERAL].join(', ')})`)
}
