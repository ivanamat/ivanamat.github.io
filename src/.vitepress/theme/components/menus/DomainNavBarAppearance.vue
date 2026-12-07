<script setup lang="ts">
// Sustituye a VPNavBarAppearance (alias en config.mts): menú Automático / Claro / Oscuro con ✓ (H-41).
import { useData } from 'vitepress'
import { computed } from 'vue'
import VPFlyout from 'vitepress/dist/client/theme-default/components/VPFlyout.vue'
import AppearanceList from './AppearanceList.vue'
import { useAppearance } from '../../menus'
const { theme } = useData()
const { current } = useAppearance()
// El botón del menú muestra el icono de la opción elegida (VPFlyout solo admite HTML en «button»).
const AUTO = '<svg class="option-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg>'
const button = computed(() =>
  current.value === 'light' ? '<span class="vpi-sun option-icon"></span>' : current.value === 'dark' ? '<span class="vpi-moon option-icon"></span>' : AUTO)
</script>

<template>
  <VPFlyout class="VPNavBarAppearance" :button="button" :label="theme.darkModeSwitchLabel || 'Appearance'">
    <AppearanceList />
  </VPFlyout>
</template>

<style scoped>
.VPNavBarAppearance { display: none; }
@media (min-width: 1280px) {
  .VPNavBarAppearance { display: flex; align-items: center; }
}
.VPNavBarAppearance :deep(.option-icon) { font-size: 16px; display: block; }
</style>
