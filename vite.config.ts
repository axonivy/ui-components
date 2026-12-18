import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import tailwindcss from '@tailwindcss/vite';
import { vanillaExtractPlugin as veVitePlugin } from '@vanilla-extract/vite-plugin';
import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolve } from 'path';
import { visualizer } from 'rollup-plugin-visualizer';
import { defineConfig } from 'vitest/config';
const dirname = typeof import.meta.dirname !== 'undefined' ? import.meta.dirname : path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [tailwindcss(), veVitePlugin(), visualizer(), react()],
  optimizeDeps: {
    include: ['@vanilla-extract/recipes/createRuntimeFn']
  },
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: {
      '@axonivy/ui-components/lib': resolve(import.meta.dirname, './packages/components/lib'),
      '@axonivy/ui-components': resolve(import.meta.dirname, './packages/components/src'),
      '@': resolve(import.meta.dirname, './packages/components/src')
    }
  },
  test: {
    // Keep browser artifact writes restricted to the local Vitest API.
    api: { host: '127.0.0.1', allowWrite: true, allowExec: false },
    attachmentsDir: 'test-results/attachments',
    reporters:
      process.env.VITEST_JUNIT_REPORT === 'true'
        ? [
            'default',
            [
              'junit',
              {
                outputFile: 'report.xml',
                classnameTemplate: '{displayName} - {filename}',
                titleTemplate: '{title} [{displayName}]'
              }
            ]
          ]
        : undefined,
    retry: 1,
    projects: [
      'packages/*/vite.config.ts',
      {
        extends: true,
        test: {
          name: 'component-hooks',
          include: ['packages/components/src/**/*.browser.test.ts?(x)'],
          globals: true,
          setupFiles: ['packages/components/src/test-utils/browserSetup.ts'],
          browser: { enabled: true, headless: true, provider: playwright({}), instances: [{ browser: 'chromium' }] }
        }
      },
      {
        extends: true,
        optimizeDeps: {
          entries: ['.storybook/preview.tsx', 'packages/{components,graph}/src/**/*.stories.tsx']
        },
        plugins: [
          storybookTest({
            configDir: path.join(dirname, '.storybook')
          })
        ],
        test: {
          name: 'storybook',
          exclude: ['**/node_modules/**'],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            screenshotFailures: true,
            instances: [{ browser: 'chromium' }, { browser: 'firefox' }, { browser: 'webkit' }]
          }
        }
      }
    ]
  }
});
