<script setup lang="ts">
// Pie mínimo para las páginas con barra lateral, donde VitePress oculta el pie del sitio: mantiene
// accesibles «Privacidad y cookies» y «Preferencias de cookies» en todas las páginas (site-analytics).
import { useData } from 'vitepress'
import { useSidebar } from 'vitepress/theme-without-fonts'

const { theme } = useData()
const { hasSidebar } = useSidebar()
</script>

<template>
  <footer v-if="hasSidebar && theme.footer" class="doc-footer-links">
    <p v-html="theme.footer.message" />
    <p v-html="theme.footer.copyright" />
  </footer>
</template>

<style scoped>
.doc-footer-links {
  margin-top: 48px;
  padding-top: 20px;
  border-top: 1px solid var(--vp-c-divider);
  font-size: 12px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}
.doc-footer-links p {
  margin: 0;
}
.doc-footer-links :deep(a) {
  color: var(--vp-c-text-2);
  text-decoration: underline;
  text-underline-offset: 2px;
}
.doc-footer-links :deep(a:hover) {
  color: var(--vp-c-brand-1);
}
</style>
