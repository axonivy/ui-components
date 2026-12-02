import preview from '../../../storybook/preview';
import { Field } from '@/components/common/field/field';
import { Label } from '@/components/common/label/label';
import { RadioGroup, RadioGroupItem } from './radio';

const meta = preview.meta({
  title: 'Common/RadioGroup',
  component: RadioGroup,
  argTypes: {
    orientation: { control: 'select', options: ['horizontal', 'vertical'] }
  },
  args: {
    disabled: false,
    orientation: 'horizontal'
  }
});

export const Default = meta.story({
  render: props => (
    <RadioGroup defaultValue='option-one' {...props}>
      <Field direction='row' alignItems='center' gap={2}>
        <RadioGroupItem value='option-one' />
        <Label>Option One</Label>
      </Field>
      <Field direction='row' alignItems='center' gap={2}>
        <RadioGroupItem value='option-two' />
        <Label>Option Two</Label>
      </Field>
      <Field direction='row' alignItems='center' gap={2}>
        <RadioGroupItem value='option-three' />
        <Label>Option Three</Label>
      </Field>
    </RadioGroup>
  )
});
