// Listado de publicaciones para PostList.vue (todas las de todos los idiomas; el componente filtra).
import { createContentLoader } from 'vitepress'

export interface PostItem { url: string; lang: string; title: string; description: string; date: string; image?: string; cover?: string; app?: string }
declare const data: PostItem[]
export { data }

export default createContentLoader('*/posts/*.md', {
  transform(raw): PostItem[] {
    return raw
      .filter((p) => !/\/posts\/$/.test(p.url))
      .map((p) => ({
        url: p.url,
        lang: p.url.split('/')[1],
        title: p.frontmatter.title,
        description: p.frontmatter.description,
        date: p.frontmatter.date instanceof Date ? p.frontmatter.date.toISOString().slice(0, 10) : String(p.frontmatter.date).slice(0, 10),
        image: p.frontmatter.image,
        cover: p.frontmatter.cover,
        app: p.frontmatter.app,
      }))
      .sort((a, b) => b.date.localeCompare(a.date))
  },
})
