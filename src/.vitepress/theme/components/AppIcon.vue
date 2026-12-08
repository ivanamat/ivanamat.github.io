<script setup lang="ts">
// Icono de app (claro y, si existe, oscuro). Sin icono: marcador neutro con la inicial (catalog-site).
import { computed } from 'vue'
import { withBase } from 'vitepress'
import { getApp, iconPath } from '../apps'

const props = withDefaults(defineProps<{ slug: string; size?: number }>(), { size: 72 })
const app = computed(() => getApp(props.slug))
const light = computed(() => iconPath(props.slug))
const dark = computed(() => iconPath(props.slug, true))
</script>

<template>
  <span class="app-icon" :style="{ width: `${size}px`, height: `${size}px` }">
    <template v-if="light">
      <img :class="{ 'only-light': dark }" :src="withBase(light)" :alt="app.name" :width="size" :height="size" decoding="async" />
      <img v-if="dark" class="only-dark" :src="withBase(dark)" :alt="app.name" :width="size" :height="size" decoding="async" />
    </template>
    <span v-else class="placeholder" :style="{ fontSize: `${size * 0.45}px` }" role="img" :aria-label="app.name">
      {{ app.name.charAt(0) }}
    </span>
  </span>
</template>

<style scoped>
.app-icon { display: inline-flex; flex-shrink: 0; }
.app-icon img { width: 100%; height: 100%; }
.only-dark { display: none; }
:global(.dark) .only-light { display: none; }
:global(.dark) .only-dark { display: block; }
.placeholder {
  display: flex; align-items: center; justify-content: center; width: 100%; height: 100%;
  border-radius: var(--app-icon-radius); background: var(--vp-c-default-soft); color: var(--vp-c-text-2);
  font-weight: 700;
}
</style>
