import { defineMain } from '@storybook/react-vite/node';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);

export default defineMain({
  stories: ['../packages/**/src/**/*.mdx', '../packages/**/src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],

  addons: [getAbsolutePath('@storybook/addon-links'), getAbsolutePath('@storybook/addon-docs'), getAbsolutePath('@storybook/addon-vitest')],

  framework: {
    name: getAbsolutePath('@storybook/react-vite'),
    options: {}
  },

  docs: {},

  features: {
    experimentalTestSyntax: true
  },

  core: {
    disableTelemetry: true
  },

  typescript: {
    reactDocgen: 'react-docgen'
  }
});

function getAbsolutePath(value: string): any {
  return dirname(require.resolve(join(value, 'package.json')));
}
