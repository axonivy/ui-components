import preview from '../../../../storybook/preview';
import { outlineData } from '@/components/editor/sidebar/outline/data';
import { Outline, type OutlineProps } from './outline';

const meta = preview.type<{ args: OutlineProps }>().meta({
  title: 'Editor/Sidebar/Outline',
  component: Outline,
  argTypes: {
    selection: { control: 'text', description: `Change selection via property (e.g. '1', '2', '3')` },
    onClick: { control: false },
    onDoubleClick: { control: false },
    outline: { control: false }
  },
  args: {
    selection: ''
  }
});

export const Default = meta.story({
  render: (props: OutlineProps) => <Outline {...props} outline={outlineData} />
} as never);
