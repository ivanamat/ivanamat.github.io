<script setup lang="ts">
// Listado de publicaciones del idioma de la página (docs/<idioma>/posts/index.md).
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as posts } from '../posts.data.mts'
import { useStrings } from '../strings'
import { webpPath } from '../../../scripts/lib/webp-path.mjs'

const { t, code } = useStrings()
const { lang } = useData()
const list = computed(() => posts.filter((p) => p.lang === code.value))
const fmt = (d: string) => new Intl.DateTimeFormat(lang.value, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(d + 'T00:00:00Z'))
</script>

<template>
  <div class="post-list">
    <p v-if="!list.length">{{ t.postEmpty }}</p>
    <article v-for="p in list" :key="p.url" class="post-card">
      <a :href="withBase(p.url)" class="post-link">
        <img v-if="p.image" :src="withBase(webpPath(p.image))" alt="" class="post-image" loading="lazy" width="1200" height="630" />
        <div class="post-body">
          <time :datetime="p.date" class="post-date">{{ fmt(p.date) }}</time>
          <h2 class="post-title">{{ p.title }}</h2>
          <p class="post-desc">{{ p.description }}</p>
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
.post-card {
  border-radius: var(--app-card-radius);
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  overflow: hidden;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.post-card:hover { border-color: var(--vp-c-brand-2); box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08); }
.vp-doc .post-link { display: flex; flex-direction: column; height: 100%; color: inherit; text-decoration: none; }
.vp-doc .post-image { display: block; width: 100%; height: auto; aspect-ratio: 1200 / 630; margin: 0; }
.post-body { padding: 20px 24px; }
.post-date { font-size: 14px; color: var(--vp-c-text-2); }
.vp-doc .post-title { margin: 4px 0 8px; padding: 0; border: 0; font-size: 20px; line-height: 1.35; }
.vp-doc .post-desc { margin: 0 0 12px; color: var(--vp-c-text-2); font-size: 15px; line-height: 1.6; }
.post-more { color: var(--vp-c-brand-1); font-weight: 600; font-size: 15px; }
.post-rss { font-size: 14px; }
</style>
