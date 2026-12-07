import { react } from '@ziloen/eslint-config'
import { defineConfig } from 'eslint/config'

export default defineConfig(react({ project: true }), {
  rules: {
    'no-restricted-imports': [
      'error',
      {
        name: 'react',
        importNames: ['default'],
        message: 'Use named imports from react.',
      },
      {
        name: 'react',
        importNames: ['useCallback', 'useEffectEvent'],
        message: 'Use useMemoizedFn from ~/hooks instead.',
      },
    ],
  },
})
