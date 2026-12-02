import '@axonivy/ui-icons/src-gen/ivy-icons.css';
import { definePreview } from '@storybook/react-vite';
import { ReadonlyProvider } from '../packages/components/src/context/useReadonly';
import '../packages/components/src/styles/global.css';
import '../packages/components/src/styles/globals.css';
import './preview.css';
import addonLinks from '@storybook/addon-links';
import addonDocs from '@storybook/addon-docs';

export default definePreview({
  parameters: {
    controls: {
      exclude: ['asChild', 'className']
    },
    backgrounds: { disable: true }
  },

  globalTypes: {
    theme: {
      description: 'Global theme for components',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', icon: 'sun', title: 'Light' },
          { value: 'dark', icon: 'moon', title: 'Dark' }
        ]
      }
    },
    readonly: {
      toolbar: {
        icon: 'unlock',
        items: [
          { value: 'false', icon: 'unlock', title: 'Read & Write' },
          { value: 'true', icon: 'lock', title: 'Readonly' }
        ]
      }
    }
  },

  decorators: [
    (StoryFn, context) => {
      const theme = context.globals.theme;
      document.body.classList.remove('dark', 'light');
      document.body.classList.add(theme);
      return (
        <ReadonlyProvider readonly={context.globals.readonly === 'true'}>
          <StoryFn />
        </ReadonlyProvider>
      );
    }
  ],

  tags: ['autodocs'],
  initialGlobals: { theme: 'light', readonly: 'false' },
  addons: [addonLinks(), addonDocs()]
});
