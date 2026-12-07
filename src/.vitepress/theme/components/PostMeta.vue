<script setup lang="ts">
// Fecha y autor bajo el título de cada publicación (docs/<idioma>/posts/<slug>.md).
import { computed } from 'vue'
import { useData } from 'vitepress'
import { useStrings } from '../strings'

const { t } = useStrings()
const { frontmatter, page, lang } = useData()
const isPost = computed(() => /^[a-z]{2}\/posts\/(?!index\.md$)/.test(page.value.relativePath) && frontmatter.value.date)
const iso = computed(() => {
  const d = frontmatter.value.date
  return d instanceof Date ? d.toISOString().slice(0, 10) : String(d ?? '').slice(0, 10)
})
const human = computed(() => new Intl.DateTimeFormat(lang.value, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso.value + 'T00:00:00Z')))
</script>

<template>
  <p v-if="isPost" class="post-meta">
    {{ t.postPublished }} <time :datetime="iso">{{ human }}</time> · {{ t.postBy }} Iván Amat
  </p>
</template>

<style scoped>
.post-meta { margin: 0 0 8px; font-size: 14px; color: var(--vp-c-text-2); }
</style>
