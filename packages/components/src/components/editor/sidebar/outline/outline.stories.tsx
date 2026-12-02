import preview from '../../../../storybook/preview';
import { expect, fn } from 'storybook/test';
import { useState } from 'react';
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

Default.test('click', { args: { onClick: fn(), onDoubleClick: fn() } }, async ({ canvas, userEvent, args }) => {
  await userEvent.click(canvas.getByRole('row', { name: 'One Columns Container' }));
  await expect(canvas.getByRole('row', { name: 'One Columns Container' })).toHaveAttribute('data-state', 'selected');
  await expect(args.onClick).toHaveBeenLastCalledWith('9');

  await userEvent.dblClick(canvas.getByRole('row', { name: 'First Name' }));
  await expect(canvas.getByRole('row', { name: 'One Columns Container' })).toHaveAttribute('data-state', 'unselected');
  await expect(canvas.getByRole('row', { name: 'First Name' })).toHaveAttribute('data-state', 'selected');
  await expect(args.onClick).toHaveBeenLastCalledWith('6');
  await expect(args.onDoubleClick).toHaveBeenCalledTimes(1);
});

Default.test('filter', async ({ canvas, userEvent }) => {
  await expect(canvas.getAllByRole('row')).toHaveLength(19);

  await userEvent.type(canvas.getByRole('textbox'), 'First Name');
  await expect(canvas.getAllByRole('row')).toHaveLength(4);

  await userEvent.clear(canvas.getByRole('textbox'));
  await userEvent.type(canvas.getByRole('textbox'), 'info');
  await expect(canvas.getAllByRole('row')).toHaveLength(2);
});

Default.test(
  'selection',
  {
    render: () => {
      const [selection, setSelection] = useState('4');
      return (
        <>
          <button onClick={() => setSelection('5')}>Change selection</button>
          <Default.Component selection={selection} />
        </>
      );
    }
  },
  async ({ canvas, userEvent }) => {
    await expect(canvas.getAllByRole('row')[3]).toHaveAttribute('data-state', 'selected');

    await userEvent.click(canvas.getByRole('button', { name: 'Change selection' }));
    await expect(canvas.getAllByRole('row')[3]).toHaveAttribute('data-state', 'unselected');
    await expect(canvas.getAllByRole('row')[4]).toHaveAttribute('data-state', 'selected');
  }
);
