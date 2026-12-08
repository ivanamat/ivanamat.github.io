<script setup lang="ts">
// Descarga de la última versión estable, con requisitos, fecha y SHA-256; prerelease aparte (catalog-site).
import { computed } from 'vue'
import { downloadUrl, getApp, historyUrl, visiblePrerelease } from '../apps'
import { useStrings } from '../strings'
import AppIcon from './AppIcon.vue'

const props = defineProps<{ app: string }>()
const { t, formatDate } = useStrings()
const data = computed(() => getApp(props.app))
const pre = computed(() => visiblePrerelease(data.value))
const archs = computed(() => data.value.requirements.arch.map((a) => t.value.arch[a] ?? a).join(t.value.archJoin))
</script>

<template>
  <div class="download">
    <div class="main">
      <AppIcon :slug="data.slug" :size="88" />
      <div class="info">
        <template v-if="data.stable">
          <a class="button" :href="downloadUrl(data.stable)" download>
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M12 3a1 1 0 0 1 1 1v9.6l3.3-3.3a1 1 0 1 1 1.4 1.4l-5 5a1 1 0 0 1-1.4 0l-5-5a1 1 0 1 1 1.4-1.4l3.3 3.3V4a1 1 0 0 1 1-1zM5 19h14a1 1 0 1 1 0 2H5a1 1 0 1 1 0-2z"/></svg>
            {{ t.download(data.name, data.stable.version) }}
          </a>
          <p class="meta">
            {{ t.requires(data.requirements.macos) }} · {{ archs }} · {{ t.published }} {{ formatDate(data.stable.published_at) }}
          </p>
          <p class="meta sha"><span>{{ t.sha }}</span> <code>{{ data.stable.sha256 }}</code></p>
        </template>
        <p v-else class="meta">{{ t.notYet }}</p>
        <a class="history" :href="historyUrl(data.slug)" target="_blank" rel="noopener noreferrer">{{ t.history }} →</a>
      </div>
    </div>
    <div v-if="pre" class="pre">
      <strong>{{ t.prerelease }} {{ pre.version }}</strong> · {{ t.prereleaseNote }}
      <a :href="downloadUrl(pre)" download>{{ pre.asset }}</a>
    </div>
  </div>
</template>

<style scoped>
.download { margin: 24px 0; padding: 24px; border-radius: var(--app-card-radius); background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-divider); }
.main { display: flex; gap: 22px; align-items: center; }
.info { min-width: 0; }
.button {
  display: inline-flex; align-items: center; gap: 8px; padding: 10px 20px; border-radius: 999px;
  background: var(--brand-red); color: #fff !important; font-weight: 600; text-decoration: none !important;
  transition: background .2s;
}
.button:hover { background: var(--vp-button-brand-hover-bg); }
.meta { margin: 10px 0 0 !important; font-size: 14px; color: var(--vp-c-text-2); line-height: 1.5 !important; }
.sha { display: flex; gap: 6px; align-items: baseline; flex-wrap: wrap; }
.sha code { font-size: 12px !important; word-break: break-all; }
.history { display: inline-block; margin-top: 8px; font-size: 14px; }
.pre { margin-top: 18px; padding-top: 14px; border-top: 1px solid var(--vp-c-divider); font-size: 14px; color: var(--vp-c-text-2); }
@media (max-width: 640px) { .main { flex-direction: column; align-items: flex-start; } }
</style>
