// Lectura de apps/<slug>/app.json en tiempo de configuración (Node): navegación y barra lateral.
// Los componentes del tema leen los mismos archivos con import.meta.glob (ver theme/apps.ts).
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { join, resolve } from 'node:path'

export interface AppRelease {
  version: string
  tag: string
  asset: string
  sha256: string
  published_at: string
}

export interface AppData {
  slug: string
  name: string
  /** Nombre del archivo .app (lo que se ve en el Terminal), p. ej. AMATFileTransfer.app. */
  bundle: string
  /** Nombres visibles anteriores, solo para notas históricas. */
  legacy_names: { name: string; until: string }[]
  vendor?: string
  summary: Record<string, string>
  requirements: { macos: string; arch: string[] }
  languages: string[]
  signed: boolean
  stable: AppRelease | null
  prerelease: AppRelease | null
}

export const repoRoot = resolve(import.meta.dirname, '..')

export function loadApps(): AppData[] {
  const dir = join(repoRoot, 'apps')
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory() && !d.name.startsWith('_') && existsSync(join(dir, d.name, 'app.json')))
    .map((d) => JSON.parse(readFileSync(join(dir, d.name, 'app.json'), 'utf8')) as AppData)
    .sort((a, b) => a.name.localeCompare(b.name))
}
