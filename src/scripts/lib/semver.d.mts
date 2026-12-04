export declare const SEMVER_RE: RegExp
export declare function isSemver(v: unknown): boolean
export declare function isPrereleaseVersion(v: string): boolean
export declare function compareSemver(a: string, b: string): number
export declare function visiblePrerelease<T extends { stable: { version: string } | null; prerelease: { version: string } | null }>(app: T): T['prerelease']
