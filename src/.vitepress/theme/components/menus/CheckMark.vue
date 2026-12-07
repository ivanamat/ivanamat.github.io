<script setup lang="ts">
// Marca de la opción en uso (H-41): una «v» del color de marca; sin ella, deja el mismo hueco.
defineProps<{ on: boolean }>()
</script>

<template>
  <span class="check" aria-hidden="true">
    <svg v-if="on" viewBox="0 0 16 16" width="14" height="14"><path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
  </span>
</template>

<style scoped>
.check {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 16px;
  margin-right: 8px;
  color: var(--vp-c-brand-1);
}
</style>
