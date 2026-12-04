// SemVer 2.0 sin dependencias: validación y comparación (sin metadatos de build).
export const SEMVER_RE =
  /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?$/

export const isSemver = (v) => typeof v === 'string' && SEMVER_RE.test(v)
export const isPrereleaseVersion = (v) => v.includes('-')

/** Negativo si a < b, 0 si son iguales, positivo si a > b. */
export function compareSemver(a, b) {
  const parse = (v) => {
    const i = v.indexOf('-')
    const core = i < 0 ? v : v.slice(0, i)
    return { nums: core.split('.').map(Number), pre: i < 0 ? [] : v.slice(i + 1).split('.') }
  }
  const x = parse(a), y = parse(b)
  for (let i = 0; i < 3; i++) if (x.nums[i] !== y.nums[i]) return x.nums[i] - y.nums[i]
  if (!x.pre.length || !y.pre.length) return y.pre.length - x.pre.length
  for (let i = 0; i < Math.max(x.pre.length, y.pre.length); i++) {
    const p = x.pre[i], q = y.pre[i]
    if (p === undefined) return -1
    if (q === undefined) return 1
    const pn = /^\d+$/.test(p), qn = /^\d+$/.test(q)
    if (pn && qn) { if (Number(p) !== Number(q)) return Number(p) - Number(q); continue }
    if (pn !== qn) return pn ? -1 : 1
    if (p !== q) return p < q ? -1 : 1
  }
  return 0
}

/** La prerelease solo cuenta si es más reciente que la estable. */
export const visiblePrerelease = (app) =>
  app.prerelease && (!app.stable || compareSemver(app.prerelease.version, app.stable.version) > 0) ? app.prerelease : null
