<script setup lang="ts">
// Catálogo de apps generado desde apps/*/app.json (catalog-site: «Portada con propósito y catálogo»).
import { withBase } from 'vitepress'
import { apps } from '../apps'
import { useStrings } from '../strings'
import AppIcon from './AppIcon.vue'

const { code, t } = useStrings()
const base = (slug: string) => `/${code.value}/apps/${slug}/`
</script>

<template>
  <div class="catalog">
    <article v-for="app in apps" :key="app.slug" class="card">
      <a :href="withBase(base(app.slug))" class="head">
        <AppIcon :slug="app.slug" :size="72" />
        <div>
          <h3>{{ app.name }}</h3>
          <p class="vendor">{{ app.vendor }}</p>
        </div>
      </a>
      <p class="summary">{{ app.summary[code] }}</p>
      <div class="foot">
        <span v-if="app.stable" class="badge">{{ t.version }} {{ app.stable.version }}</span>
        <span v-else class="badge soon">{{ t.comingSoon }}</span>
        <span class="links">
          <a v-if="app.stable" class="btn primary" :href="withBase(base(app.slug) + 'install')">{{ t.install }}</a>
          <a class="btn" :href="withBase(base(app.slug) + 'user_guide')">{{ t.guide }}</a>
        </span>
      </div>
    </article>
  </div>
</template>

<style scoped>
.catalog { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; margin-top: 24px; }
.card {
  display: flex; flex-direction: column; gap: 14px; padding: 22px; border-radius: var(--app-card-radius);
  background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-divider); transition: border-color .2s, transform .2s;
}
.card:hover { border-color: var(--vp-c-brand-2); transform: translateY(-1px); }
.head { display: flex; gap: 16px; align-items: center; color: inherit; text-decoration: none; }
h3 { margin: 0; font-size: 20px; font-weight: 600; line-height: 1.2; }
.vendor { margin: 2px 0 0; font-size: 13px; color: var(--vp-c-text-2); }
.summary { margin: 0; flex: 1; color: var(--vp-c-text-2); line-height: 1.55; font-size: 15px; }
.foot { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
.badge { font-size: 12px; font-weight: 600; padding: 3px 10px; border-radius: 999px; background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); }
.badge.soon { background: var(--vp-c-default-soft); color: var(--vp-c-text-2); }
.links { display: flex; gap: 8px; }
.btn {
  font-size: 14px; font-weight: 500; padding: 5px 14px; border-radius: 999px; text-decoration: none;
  border: 1px solid var(--vp-c-divider); color: var(--vp-c-text-1); transition: background .2s;
}
.btn:hover { background: var(--vp-c-default-soft); }
.btn.primary { background: var(--brand-red); border-color: var(--brand-red); color: #fff; }
.btn.primary:hover { background: var(--vp-button-brand-hover-bg); }
</style>
