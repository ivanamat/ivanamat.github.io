<script lang="ts" setup>
// Sustituye a VPNavBarExtra (menú «…» entre 768 y 1279 px) con las listas de idioma y apariencia (H-41).
import { useData } from 'vitepress'
import VPFlyout from 'vitepress/dist/client/theme-default/components/VPFlyout.vue'
import VPSocialLinks from 'vitepress/dist/client/theme-default/components/VPSocialLinks.vue'
import AppearanceList from './AppearanceList.vue'
import LanguageList from './LanguageList.vue'
const { theme } = useData()
</script>

<template>
  <VPFlyout class="VPNavBarExtra" label="extra navigation">
    <div class="group translations">
      <p class="title">{{ theme.langMenuLabel || 'Change language' }}</p>
      <LanguageList />
    </div>
    <div class="group">
      <p class="title">{{ theme.darkModeSwitchLabel || 'Appearance' }}</p>
      <AppearanceList />
    </div>
    <div v-if="theme.socialLinks" class="group">
      <div class="item social-links">
        <VPSocialLinks class="social-links-list" :links="theme.socialLinks" />
      </div>
    </div>
  </VPFlyout>
</template>

<style scoped>
.VPNavBarExtra { display: none; margin-right: -12px; }
@media (min-width: 768px) { .VPNavBarExtra { display: block; } }
@media (min-width: 1280px) { .VPNavBarExtra { display: none; } }
.title {
  padding: 0 24px 0 8px;
  line-height: 32px;
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2);
}
.item.social-links { display: flex; align-items: center; padding: 0 12px; }
.social-links-list { margin: -4px -8px; }
</style>
