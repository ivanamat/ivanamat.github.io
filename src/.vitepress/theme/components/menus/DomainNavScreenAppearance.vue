<script setup lang="ts">
// Sustituye a VPNavScreenAppearance (menú del móvil): Automático / Claro / Oscuro con ✓ (H-41).
import { useData } from 'vitepress'
import AppearanceList from './AppearanceList.vue'
const { theme } = useData()
</script>

<template>
  <div class="VPNavScreenAppearance">
    <p class="text">{{ theme.darkModeSwitchLabel || 'Appearance' }}</p>
    <AppearanceList compact />
  </div>
</template>

<style scoped>
.VPNavScreenAppearance {
  border-radius: 8px;
  padding: 12px 16px;
  background-color: var(--vp-c-bg-soft);
}
.text { line-height: 24px; font-size: 12px; font-weight: 500; color: var(--vp-c-text-2); }
</style>
