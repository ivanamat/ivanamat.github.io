// Bloque <!-- download:start --> … <!-- download:end --> de install.md: la descarga vigente en Markdown
// puro, legible también en github.com (catalog-site: «Legible en GitHub»). Lo regenera la automatización.
import { visiblePrerelease } from './semver.mjs'

export const RELEASES_URL = 'https://github.com/ivanamat/ivanamat.github.io/releases'
export const START = '<!-- download:start -->'
export const END = '<!-- download:end -->'

const labels = {
  es: {
    note: 'Bloque generado automáticamente en cada versión; no lo edites a mano.',
    version: 'Versión', date: 'publicada el', file: 'Descarga', sha: 'SHA-256',
    pre: 'Versión de prueba', none: 'Todavía no hay ninguna versión publicada.', history: 'Todas las versiones',
  },
  en: {
    note: 'Block generated automatically on every release; do not edit it by hand.',
    version: 'Version', date: 'released on', file: 'Download', sha: 'SHA-256',
    pre: 'Beta version', none: 'No version has been released yet.', history: 'All releases',
  },
  fr: {
    note: 'Bloc généré automatiquement à chaque version ; ne le modifiez pas à la main.',
    version: 'Version', date: 'publiée le', file: 'Téléchargement', sha: 'SHA-256',
    pre: 'Version bêta', none: 'Aucune version n’a encore été publiée.', history: 'Toutes les versions',
  },
  de: {
    note: 'Block wird bei jeder Version automatisch erzeugt; bitte nicht von Hand bearbeiten.',
    version: 'Version', date: 'veröffentlicht am', file: 'Download', sha: 'SHA-256',
    pre: 'Testversion', none: 'Es wurde noch keine Version veröffentlicht.', history: 'Alle Versionen',
  },
  pt: {
    note: 'Bloco gerado automaticamente a cada versão; não o edite à mão.',
    version: 'Versão', date: 'publicada em', file: 'Download', sha: 'SHA-256',
    pre: 'Versão de teste', none: 'Ainda não há nenhuma versão publicada.', history: 'Todas as versões',
  },
  zh: {
    note: '此区块在每次发布时自动生成，请勿手动编辑。',
    version: '版本', date: '发布于', file: '下载', sha: 'SHA-256',
    pre: '测试版', none: '尚未发布任何版本。', history: '所有版本',
  },
}

export const downloadUrl = (r) => `${RELEASES_URL}/download/${r.tag}/${r.asset}`
export const historyUrl = (slug) => `${RELEASES_URL}?q=${encodeURIComponent(slug + '-v')}&expanded=true`

/** Etiquetas para un idioma; los idiomas sin traducción usan el inglés. */
const L = (lang) => labels[lang] ?? labels.en

export function renderBlock(app, lang) {
  const t = L(lang)
  const prerelease = visiblePrerelease(app)
  const day = (iso) => iso.slice(0, 10)
  const lines = [START, `<!-- ${t.note} -->`, '']
  if (app.stable) {
    const s = app.stable
    lines.push(
      `- **${t.version}:** ${s.version} (${t.date} ${day(s.published_at)})`,
      `- **${t.file}:** [${s.asset}](${downloadUrl(s)})`,
      `- **${t.sha}:** \`${s.sha256}\``,
    )
  } else {
    lines.push(`- ${t.none}`)
  }
  if (prerelease) {
    lines.push(`- **${t.pre}:** [${prerelease.asset}](${downloadUrl(prerelease)}) (${prerelease.version})`)
  }
  lines.push(`- [${t.history}](${historyUrl(app.slug)})`, '', END)
  return lines.join('\n')
}

/** Sustituye el bloque existente. Falla si el archivo no tiene exactamente un bloque. */
export function replaceBlock(markdown, block) {
  const a = markdown.indexOf(START), b = markdown.indexOf(END)
  if (a < 0 || b < a || markdown.indexOf(START, a + 1) >= 0) {
    throw new Error('install.md debe contener exactamente un bloque download:start/download:end')
  }
  return markdown.slice(0, a) + block + markdown.slice(b + END.length)
}
