// Datos de las apps para los componentes (navegador y SSR). Misma fuente que .vitepress/apps.mts.
import type { AppData, AppRelease } from '../apps.mts'

export type { AppData, AppRelease }

const modules = import.meta.glob<AppData>(['../../apps/*/app.json', '!../../apps/_template/app.json'], {
  eager: true,
  import: 'default',
})
const iconFiles = Object.keys(import.meta.glob('../../assets/apps/*/icon/icon-256.png', { query: '?url' }))
const darkIconFiles = Object.keys(import.meta.glob('../../assets/apps/*/icon/icon-dark-256.png', { query: '?url' }))

export const apps: AppData[] = Object.values(modules).sort((a, b) => a.name.localeCompare(b.name))

export function getApp(slug: string): AppData {
  const app = apps.find((a) => a.slug === slug)
  if (!app) throw new Error(`App desconocida: ${slug}`)
  return app
}

export const RELEASES_URL = 'https://github.com/ivanamat/ivanamat.github.io/releases'

export const downloadUrl = (r: AppRelease) => `${RELEASES_URL}/download/${r.tag}/${r.asset}`
export const historyUrl = (slug: string) => `${RELEASES_URL}?q=${encodeURIComponent(slug + '-v')}&expanded=true`

export const iconPath = (slug: string, dark = false) => {
  const files = dark ? darkIconFiles : iconFiles
  const name = dark ? 'icon-dark-256.png' : 'icon-256.png'
  // Las páginas usan el WebP que sync-assets genera junto a cada PNG (site-performance, H-45).
  return files.some((f) => f.includes(`/apps/${slug}/icon/${name}`)) ? `/assets/apps/${slug}/icon/${name.replace(/\.png$/, '.webp')}` : null
}

export { compareSemver, visiblePrerelease } from '../../scripts/lib/semver.mjs'
