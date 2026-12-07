// Estado y opciones de los menús de idioma y apariencia (H-41). Los usan los componentes de
// components/menus/, que sustituyen a los de VitePress (alias en config.mts).
import { useData } from 'vitepress'
import { useStorage } from '@vueuse/core'
import { computed, onMounted, ref } from 'vue'
import { LANGUAGES } from '../domain.mts'
import { useStrings } from './strings'

/** Los seis idiomas, en el orden de domain.mts, con el enlace a la misma página en cada uno. */
export function useLanguageItems() {
  const { site, localeIndex, page, hash } = useData()
  return computed(() => {
    const rel = page.value.relativePath.replace(/^[a-z]{2}\//, '')
    const path = rel.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')
    return LANGUAGES.filter((l) => site.value.locales[l.code]).map((l) => ({
      code: l.code,
      text: site.value.locales[l.code].label ?? l.label,
      link: `/${l.code}/${page.value.isNotFound ? '' : path}${hash.value}`,
      current: localeIndex.value === l.code,
    }))
  })
}

export type Appearance = 'auto' | 'light' | 'dark'
/** Clave de VitePress (APPEARANCE_KEY): su useDark escucha los cambios hechos con useStorage. */
export const APPEARANCE_KEY = 'vitepress-theme-appearance'

export function useAppearance() {
  const mode = useStorage<Appearance>(APPEARANCE_KEY, 'auto')
  const { t } = useStrings()
  // La preferencia solo existe en el navegador: hasta montar no se marca ninguna opción, para que el
  // HTML estático (que no la conoce) coincida con la primera renderización y Vue no deje marcas viejas.
  const mounted = ref(false)
  onMounted(() => { mounted.value = true })
  const current = computed<Appearance | null>(() =>
    !mounted.value ? null : mode.value === 'light' || mode.value === 'dark' ? mode.value : 'auto')
  const options = computed(() => [
    { value: 'auto' as const, text: t.value.appearanceAuto, icon: 'auto' },
    { value: 'light' as const, text: t.value.appearanceLight, icon: 'sun' },
    { value: 'dark' as const, text: t.value.appearanceDark, icon: 'moon' },
  ])
  const set = (v: Appearance) => { mode.value = v }
  return { current, options, set }
}
