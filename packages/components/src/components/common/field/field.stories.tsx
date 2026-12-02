import preview from '../../../storybook/preview';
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
