<script setup lang="ts">
// Opciones de apariencia con ✓ en la elegida (H-41). `compact`: estilo del menú del móvil.
import { useAppearance } from '../../menus'
import AppearanceIcon from './AppearanceIcon.vue'
import CheckMark from './CheckMark.vue'
defineProps<{ compact?: boolean }>()
const { current, options, set } = useAppearance()
</script>

<template>
  <div class="list" :class="{ compact }" role="menu">
    <button
      v-for="o in options"
      :key="o.value"
      type="button"
      class="option"
      :class="{ current: current === o.value }"
      role="menuitemradio"
      :aria-checked="current === o.value"
      @click="set(o.value)"
    >
      <CheckMark :on="current === o.value" />
      <AppearanceIcon :mode="o.value" />
      <span class="text">{{ o.text }}</span>
    </button>
  </div>
</template>

<style scoped>
.list { display: flex; flex-direction: column; }
.option {
  display: flex;
  align-items: center;
  border-radius: 6px;
  padding: 0 12px 0 8px;
  line-height: 32px;
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-1);
  text-align: left;
  white-space: nowrap;
  transition: background-color 0.25s, color 0.25s;
}
.option:hover { color: var(--vp-c-brand-1); background-color: var(--vp-c-default-soft); }
.option.current { font-weight: 700; }
.text { margin-left: 8px; }
.compact .option { padding-left: 0; font-size: 13px; }
</style>
