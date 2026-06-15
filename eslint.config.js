// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
import storybook from "eslint-plugin-storybook";

import agent from 'eslint-config-agent';

export default [...agent, {
  ignores: ['dist/', 'node_modules/', 'coverage/', 'src/stories/', '**/*.stories.tsx', '.storybook/', 'storybook-static/'],
}, ...storybook.configs["flat/recommended"], {
  // Require `import type` for type-only imports so bundlers and the
  // declaration-file build can reliably erase them (no accidental runtime imports).
  rules: {
    '@typescript-eslint/consistent-type-imports': 'error',
  },
}];
