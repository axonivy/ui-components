import preview from '../../../storybook/preview';
import { expect } from 'storybook/test';
import { Button } from '@/components/common/button/button';
import { Input } from '@/components/common/input/input';
import { IvyIcons } from '@axonivy/ui-icons';
import { BasicField, Field, type BasicFieldProps } from './field';

const meta = preview.type<{ args: BasicFieldProps }>().meta({
  title: 'Common/Field',
  component: Field,
  argTypes: {
    message: { control: 'object' },
    control: { control: 'object' }
  },
  args: {
    label: 'Name'
  }
});

export const Default = meta.story({
  render: props => (
    <BasicField {...props}>
      <Input />
    </BasicField>
  )
});

export const WithMessage = meta.story({
  render: props => (
    <BasicField message={{ message: 'this is a warning', variant: 'warning' }} {...props} label='Name'>
      <Input />
    </BasicField>
  )
});

export const WithControl = meta.story({
  render: props => (
    <BasicField control={<Button icon={IvyIcons.Trash} aria-label='Remove row' onClick={() => alert('remove')} />} {...props} label='Name'>
      <Input />
    </BasicField>
  )
});

WithControl.test('control', async ({ canvas }) => {
  await expect(canvas.getByRole('button', { name: 'Remove row' })).toBeVisible();
});

WithMessage.test('message', async ({ canvas }) => {
  const input = canvas.getByRole('textbox');
  const message = canvas.getByRole('paragraph');
  await expect(input).toHaveAttribute('aria-describedby', message.id);
});
