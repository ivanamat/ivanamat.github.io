<script setup lang="ts">
// Listado de publicaciones del idioma de la página (docs/<idioma>/posts/index.md).
// Tarjetas iguales (H-58): la captura entera en un escenario de 16:10, la aplicación, la fecha, el título
// (dos líneas), la descripción (tres) y «Leer» al pie.
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as posts } from '../posts.data.mts'
import { useStrings } from '../strings'
import { getApp } from '../apps'
import AppIcon from './AppIcon.vue'
import { webpPath } from '../../../scripts/lib/webp-path.mjs'

const { t, code } = useStrings()
const { lang } = useData()
const list = computed(() => posts.filter((p) => p.lang === code.value))
const fmt = (d: string) => new Intl.DateTimeFormat(lang.value, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(d + 'T00:00:00Z'))
const cover = (p: (typeof posts)[number]) => p.cover ?? p.image
</script>

<template>
  <div class="post-list">
    <p v-if="!list.length">{{ t.postEmpty }}</p>
    <article v-for="p in list" :key="p.url" class="post-card">
      <a :href="withBase(p.url)" class="post-link">
        <div v-if="cover(p)" class="post-stage">
          <img :src="withBase(webpPath(cover(p)!))" alt="" class="post-image" loading="lazy" />
        </div>
        <div class="post-body">
          <span v-if="p.app" class="post-app"><AppIcon :slug="p.app" :size="20" aria-hidden="true" />{{ getApp(p.app).name }}</span>
          <time :datetime="p.date" class="post-date">{{ fmt(p.date) }}</time>
          <h2 class="post-title">{{ p.title }}</h2>
          <div class="post-grow"><p class="post-desc">{{ p.description }}</p></div>
          <span class="post-more">{{ t.postRead }} →</span>
        </div>
      </a>
    </article>
    <p class="post-rss"><a :href="withBase(`/${code}/feed.xml`)" target="_self">{{ t.postRss }}</a></p>
  </div>
</template>

<style scoped>
.post-list { display: grid; gap: 24px; margin-top: 24px; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); }
.post-rss { grid-column: 1 / -1; }
/* Tarjeta del sitio (H-60): la de antes de la marca v2, con la disposición de H-58. */
.post-card {
  border-radius: var(--app-card-radius);
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  overflow: hidden;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.post-card:hover { border-color: var(--vp-c-brand-2); box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08); }
.vp-doc .post-link { display: flex; flex-direction: column; height: 100%; color: inherit; text-decoration: none; }
/* Escenario (H-58): proporción fija y la captura entera, como una ventana de macOS. */
.post-stage {
  /* min-height: 0 para que una captura alta no estire el escenario. */
  aspect-ratio: 16 / 10; min-height: 0; overflow: hidden; box-sizing: border-box;
  display: flex; align-items: center; justify-content: center; padding: 18px;
  background: linear-gradient(var(--vp-c-bg-soft), var(--vp-c-bg-alt)); border-bottom: 1px solid var(--vp-c-divider);
}
.vp-doc .post-image {
  display: block; max-width: 100%; max-height: 100%; min-height: 0; width: auto; height: auto; margin: 0; border-radius: 8px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25), 0 0 0 0.5px rgba(0, 0, 0, 0.2);
}
.post-body { display: flex; flex-direction: column; flex: 1; padding: 18px 22px 22px; }
.post-app { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--vp-c-text-2); margin-bottom: 2px; }
.post-date { font-size: 13px; color: var(--vp-c-text-2); }
.vp-doc .post-title {
  margin: 4px 0 8px; padding: 0; border: 0; font-size: 19px; line-height: 1.35;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.post-grow { flex: 1; margin-bottom: 14px; }
.vp-doc .post-desc {
  margin: 0; color: var(--vp-c-text-2); font-size: 15px; line-height: 1.55;
  display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;
}
.post-more { color: var(--vp-c-brand-1); font-weight: 600; font-size: 15px; }
.post-rss { font-size: 14px; }
</style>
