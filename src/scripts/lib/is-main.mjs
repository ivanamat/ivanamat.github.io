import { realpathSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

/** true si el módulo se ejecuta directamente (`node script.mjs`), resolviendo enlaces simbólicos. */
export function isMain(metaUrl) {
  if (!process.argv[1]) return false
  try {
    return realpathSync(process.argv[1]) === realpathSync(fileURLToPath(metaUrl))
  } catch {
    return false
  }
}
