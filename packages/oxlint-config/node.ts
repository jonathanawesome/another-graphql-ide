import { defineConfig } from 'oxlint'

import baseConfig from './index.ts'

export default defineConfig({
  extends: [baseConfig],
  overrides: [
    {
      files: ['**/*.ts'],
      env: { node: true },
      rules: {
        'no-console': 'off', // console is fine in Node
        'prefer-promise-reject-errors': 'error',
      },
    },
  ],
})
