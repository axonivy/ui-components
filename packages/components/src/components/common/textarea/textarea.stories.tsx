import preview from '../../../storybook/preview';
import { BasicField } from '@/components/common/field/field';
import { Textarea } from './textarea';

const meta = preview.meta({
  title: 'Common/Textarea',
  component: Textarea,
  args: {
    disabled: false,
    autoResize: false
  }
});

export const Default = meta.story({
  render: props => <Textarea placeholder='Email' {...props} />
});

export const WithFieldset = meta.story({
  render: props => (
    <BasicField label='Name' message={{ message: 'this is a warning', variant: 'warning' }}>
      <Textarea {...props} />
    </BasicField>
  )
});
