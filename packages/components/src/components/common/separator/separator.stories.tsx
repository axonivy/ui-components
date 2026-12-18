import preview from '../../../storybook/preview';
import { Separator } from './separator';

const meta = preview.meta({
  title: 'Common/Separator',
  component: Separator
});

export const Default = meta.story({
  render: () => (
    <div style={{ width: '100%', maxWidth: 300, margin: '0 15px' }}>
      <div style={{ fontWeight: 500 }}>Base UI primitives</div>
      <div>An open-source UI component library.</div>
      <Separator />
      <div style={{ display: 'flex', height: 20, alignItems: 'center' }}>
        <div>Blog</div>
        <Separator decorative orientation='vertical' />
        <div>Docs</div>
        <Separator decorative orientation='vertical' />
        <div>Source</div>
      </div>
    </div>
  )
});
