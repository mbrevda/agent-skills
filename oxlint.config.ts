import {base, mergeConfigs} from '@mbrevda/tooling-configs/oxlint'

export default mergeConfigs(base, {
  env: {node: true},
  rules: {'import/no-nodejs-modules': 'off'},
})
