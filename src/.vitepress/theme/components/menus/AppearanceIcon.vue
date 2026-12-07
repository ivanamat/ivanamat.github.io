<script setup lang="ts">
// Icono de la apariencia: sol (claro), luna (oscuro) o círculo partido (automático).
defineProps<{ mode: string }>()
</script>

<template>
  <span v-if="mode === 'light'" class="vpi-sun icon" aria-hidden="true" />
  <span v-else-if="mode === 'dark'" class="vpi-moon icon" aria-hidden="true" />
  <svg v-else class="icon" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true">
    <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2" />
    <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" />
  </svg>
</template>

<style scoped>
.icon { font-size: 16px; }
</style>
