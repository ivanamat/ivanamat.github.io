<script setup lang="ts">
// URL estable /<idioma>/apps/<slug>/download: redirige al .dmg vigente. La redirección sin JavaScript la
// añade config.mts con <meta http-equiv="refresh"> en la compilación (catalog-site: «URL de descarga estable»).
import { computed, onMounted } from 'vue'
import { withBase } from 'vitepress'
import { downloadUrl, getApp } from '../apps'
import { useStrings } from '../strings'

const props = defineProps<{ app: string }>()
const { code, t } = useStrings()
const data = computed(() => getApp(props.app))
const url = computed(() => (data.value.stable ? downloadUrl(data.value.stable) : null))
onMounted(() => { if (url.value) window.location.replace(url.value) })
</script>

<template>
  <div class="redirect">
    <template v-if="url">
      <p>{{ t.redirecting }}</p>
      <p>{{ t.manual }} <a :href="url">{{ data.stable!.asset }}</a></p>
    </template>
    <p v-else>{{ t.notYet }}</p>
    <p><a :href="withBase(`/${code}/apps/${data.slug}/install`)">← {{ t.back }}</a></p>
  </div>
</template>
