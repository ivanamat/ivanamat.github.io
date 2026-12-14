// Publicaciones: docs/<idioma>/posts/<slug>.md, con el mismo <slug> en los seis idiomas.
// Frontmatter obligatorio: title, description, date (AAAA-MM-DD); opcional: image (ruta pública, para
// compartir y el RSS), cover (captura del listado, H-58) y app (slug de src/apps/).
// Lo usan seo.mts (BlogPosting), el listado (posts.data.mts) y scripts/feeds.mjs (RSS).
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

export interface Post {
  lang: string
  slug: string
  title: string
  description: string
  date: string
  image?: string
  cover?: string
  app?: string
}

/** Frontmatter sencillo (clave: valor en una línea, con o sin comillas). */
export function frontmatter(text: string): Record<string, string> {
  const m = text.match(/^---\n([\s\S]*?)\n---/)
  const out: Record<string, string> = {}
  for (const line of m?.[1].split('\n') ?? []) {
    const kv = line.match(/^([A-Za-z_]+):\s*(.+)$/)
    if (!kv) continue
    let v = kv[2].trim()
    if (v.startsWith('"')) v = JSON.parse(v)
    else if (v.startsWith("'")) v = v.slice(1, -1).replace(/''/g, "'")
    out[kv[1]] = v
  }
  return out
}

/** Publicaciones de un idioma, de la más reciente a la más antigua. */
export function loadPosts(srcDir: string, lang: string): Post[] {
  const dir = join(srcDir, lang, 'posts')
  if (!existsSync(dir)) return []
  return readdirSync(dir)
    .filter((f) => f.endsWith('.md') && f !== 'index.md')
    .map((f) => {
      const fm = frontmatter(readFileSync(join(dir, f), 'utf8'))
      return { lang, slug: f.replace(/\.md$/, ''), title: fm.title, description: fm.description, date: fm.date, image: fm.image, cover: fm.cover, app: fm.app }
    })
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))
}

export const isPostPath = (rel: string) => /^[a-z]{2}\/posts\/(?!index\.md$)[^/]+\.md$/.test(rel)
