<script setup lang="ts">
// Aviso de cookies (spec site-analytics, H-23). «Aceptar» y «Rechazar» tienen el mismo peso visual.
// La decisión se guarda en localStorage («hub-consent») y se comunica a Tag Manager con
// gtag('consent', 'update'). Cualquier enlace con data-consent-open (pie de página) lo vuelve a abrir.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vitepress'
import { CONSENT_KEY } from '../../analytics.mts'
import { useStrings } from '../strings'

const { t, code } = useStrings()
const open = ref(false)

type Choice = 'granted' | 'denied'
declare global { interface Window { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] } }

function stored(): Choice | null {
  try { const v = localStorage.getItem(CONSENT_KEY); return v === 'granted' || v === 'denied' ? v : null } catch { return null }
}

function choose(choice: Choice) {
  try { localStorage.setItem(CONSENT_KEY, choice) } catch {}
  window.gtag?.('consent', 'update', { analytics_storage: choice })
  window.dataLayer?.push({ event: 'hub_consent', consent: choice })
  open.value = false
}

function onClick(e: MouseEvent) {
  const a = (e.target as Element | null)?.closest?.('[data-consent-open]')
  if (a) { e.preventDefault(); open.value = true }
}

onMounted(() => {
  open.value = stored() === null
  document.addEventListener('click', onClick)
})
onBeforeUnmount(() => document.removeEventListener('click', onClick))
</script>

<template>
  <Transition name="consent">
    <section v-if="open" class="consent" role="dialog" aria-live="polite" :aria-label="t.consentTitle">
      <p class="consent-title">{{ t.consentTitle }}</p>
      <p class="consent-text">
        {{ t.consentText }}
        <a :href="withBase(`/${code}/privacy`)">{{ t.consentMore }}</a>
      </p>
      <div class="consent-actions">
        <button type="button" class="consent-btn" @click="choose('denied')">{{ t.consentReject }}</button>
        <button type="button" class="consent-btn" @click="choose('granted')">{{ t.consentAccept }}</button>
      </div>
    </section>
  </Transition>
</template>

<style scoped>
.consent {
  position: fixed;
  z-index: 100;
  right: 16px;
  bottom: 16px;
  left: 16px;
  max-width: 440px;
  margin-left: auto;
  padding: 18px 20px;
  border-radius: 14px;
  background: var(--vp-c-bg-elv);
  border: 1px solid var(--vp-c-divider);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.18);
}
.consent-title {
  margin: 0 0 6px;
  font-weight: 600;
  font-size: 15px;
}
.consent-text {
  margin: 0;
  font-size: 13px;
  line-height: 1.55;
  color: var(--vp-c-text-2);
}
.consent-text a {
  color: var(--vp-c-brand-1);
  font-weight: 500;
}
.consent-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-top: 14px;
}
/* Mismo estilo para las dos opciones (sin «patrón oscuro»). */
.consent-btn {
  padding: 8px 14px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  background: var(--vp-c-default-soft);
  border: 1px solid var(--vp-c-divider);
  transition: background-color 0.2s;
}
.consent-btn:hover {
  background: var(--vp-c-default-3);
}
.consent-btn:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}
.consent-enter-active,
.consent-leave-active {
  transition: opacity 0.25s, transform 0.25s;
}
.consent-enter-from,
.consent-leave-to {
  opacity: 0;
  transform: translateY(12px);
}
</style>
