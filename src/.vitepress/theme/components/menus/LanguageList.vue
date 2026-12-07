<script setup lang="ts">
// Lista de idiomas con ✓ en el actual (H-41). `compact`: estilo del menú del móvil.
import { useLanguageItems } from '../../menus'
import CheckMark from './CheckMark.vue'
defineProps<{ compact?: boolean }>()
const items = useLanguageItems()
</script>

<template>
  <ul class="list" :class="{ compact }">
    <li v-for="item in items" :key="item.code">
      <span v-if="item.current" class="option current" aria-current="true" :lang="item.code">
        <CheckMark :on="true" />{{ item.text }}
      </span>
      <a v-else class="option" :href="item.link" :lang="item.code" :hreflang="item.code">
        <CheckMark :on="false" />{{ item.text }}
      </a>
    </li>
  </ul>
</template>

<style scoped>
.list { margin: 0; padding: 0; list-style: none; }
.option {
  display: flex;
  align-items: center;
  border-radius: 6px;
  padding: 0 12px 0 8px;
  line-height: 32px;
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-1);
  white-space: nowrap;
  transition: background-color 0.25s, color 0.25s;
}
a.option:hover { color: var(--vp-c-brand-1); background-color: var(--vp-c-default-soft); }
.option.current { font-weight: 700; }
.compact .option { padding-left: 0; font-size: 13px; }
</style>
