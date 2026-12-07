<script setup lang="ts">
// Sustituye a VPNavBarTranslations (alias en config.mts): los seis idiomas con ✓ en el actual (H-41).
import { useData } from 'vitepress'
import VPFlyout from 'vitepress/dist/client/theme-default/components/VPFlyout.vue'
import LanguageList from './LanguageList.vue'
const { theme } = useData()
</script>

<template>
  <VPFlyout class="VPNavBarTranslations" icon="vpi-languages" :label="theme.langMenuLabel || 'Change language'">
    <div class="items"><LanguageList /></div>
  </VPFlyout>
</template>

<style scoped>
.VPNavBarTranslations { display: none; }
@media (min-width: 1280px) {
  .VPNavBarTranslations { display: flex; align-items: center; }
}
</style>
