<script setup lang="ts">
// Sustituye a VPNavScreenTranslations (menú del móvil): los seis idiomas con ✓ en el actual (H-41).
import { useData } from 'vitepress'
import { ref } from 'vue'
import LanguageList from './LanguageList.vue'
const { site, localeIndex, theme } = useData()
const isOpen = ref(false)
</script>

<template>
  <div class="VPNavScreenTranslations" :class="{ open: isOpen }">
    <button class="title" :aria-expanded="isOpen" :aria-label="theme.langMenuLabel" @click="isOpen = !isOpen">
      <span class="vpi-languages icon lang" />
      {{ site.locales[localeIndex]?.label }}
      <span class="vpi-chevron-down icon chevron" />
    </button>
    <div class="list"><LanguageList compact /></div>
  </div>
</template>

<style scoped>
.VPNavScreenTranslations { height: 24px; overflow: hidden; }
.VPNavScreenTranslations.open { height: auto; }
.title { display: flex; align-items: center; font-size: 14px; font-weight: 500; color: var(--vp-c-text-1); }
.icon { font-size: 16px; }
.icon.lang { margin-right: 8px; }
.icon.chevron { margin-left: 4px; }
.list { padding: 4px 0 0; }
</style>
