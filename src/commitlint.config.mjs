// Conventional Commits 1.0.0 (openspec/project.md §5, H-52).
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [2, 'always', [
      'feat', 'fix', 'docs', 'style', 'refactor', 'perf', 'test', 'build', 'ci', 'chore', 'revert', 'security',
    ]],
    'header-max-length': [2, 'always', 72],
  },
}
