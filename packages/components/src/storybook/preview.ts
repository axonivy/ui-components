import addonDocs from '@storybook/addon-docs';
import addonLinks from '@storybook/addon-links';
import { definePreview, type ReactPreview } from '@storybook/react-vite';

// The addon types are inferred from the root Storybook config at runtime.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const preview: ReactPreview<any> = definePreview({ addons: [addonLinks(), addonDocs()] });

export default preview;
