import format from '@mbrevda/tooling-configs/oxfmt'

const config = {
  ...format,
  ignorePatterns: ['CHANGELOG.md', '.release-please-manifest.json'],
}

export default config
