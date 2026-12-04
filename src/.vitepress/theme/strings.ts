// Textos de los componentes del tema, por idioma (mismos códigos que .vitepress/locales.mts).
import { useData } from 'vitepress'
import { computed } from 'vue'

const strings = {
  es: {
    install: 'Instalar',
    guide: 'Guía de uso',
    comingSoon: 'Próximamente',
    version: 'Versión',
    download: (name: string, v: string) => `Descargar ${name} ${v}`,
    published: 'Publicada el',
    requires: (macos: string) => `macOS ${macos.replace(/\.0$/, '')} o posterior`,
    arch: { arm64: 'Apple Silicon', x86_64: 'Intel' } as Record<string, string>,
    archJoin: ' e ',
    sha: 'SHA-256',
    history: 'Todas las versiones',
    prerelease: 'Versión de prueba',
    prereleaseNote: 'Puede contener errores. Para el uso diario, instala la versión estable.',
    notYet: 'Todavía no hay ninguna versión publicada.',
    redirecting: 'Iniciando la descarga…',
    manual: 'Si no empieza sola, descárgala aquí:',
    back: 'Volver a la instalación',
    consentTitle: 'Cookies de analítica',
    consentText: 'Usamos Google Analytics para saber qué páginas se visitan y mejorar el sitio. Solo se activa si lo aceptas, y puedes cambiar de idea cuando quieras desde el pie de página.',
    consentMore: 'Más información',
    consentAccept: 'Aceptar',
    consentReject: 'Rechazar',
  },
  en: {
    install: 'Install',
    guide: 'User guide',
    comingSoon: 'Coming soon',
    version: 'Version',
    download: (name: string, v: string) => `Download ${name} ${v}`,
    published: 'Released on',
    requires: (macos: string) => `macOS ${macos.replace(/\.0$/, '')} or later`,
    arch: { arm64: 'Apple Silicon', x86_64: 'Intel' } as Record<string, string>,
    archJoin: ' and ',
    sha: 'SHA-256',
    history: 'All releases',
    prerelease: 'Beta version',
    prereleaseNote: 'It may contain bugs. For everyday use, install the stable version.',
    notYet: 'No version has been released yet.',
    redirecting: 'Starting the download…',
    manual: 'If it does not start automatically, download it here:',
    back: 'Back to installation',
    consentTitle: 'Analytics cookies',
    consentText: 'We use Google Analytics to learn which pages are visited and improve the site. It is only enabled if you accept, and you can change your mind at any time from the footer.',
    consentMore: 'Learn more',
    consentAccept: 'Accept',
    consentReject: 'Reject',
  },
}

export type Lang = keyof typeof strings

export function useStrings() {
  const { localeIndex, lang } = useData()
  const code = computed<Lang>(() => (localeIndex.value in strings ? localeIndex.value : 'en') as Lang)
  return {
    code,
    t: computed(() => strings[code.value]),
    formatDate: (iso: string) =>
      new Intl.DateTimeFormat(lang.value, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso)),
  }
}
