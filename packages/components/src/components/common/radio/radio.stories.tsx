import preview from '../../../storybook/preview';
import { expect } from 'storybook/test';
import { ReadonlyProvider } from '@/context/useReadonly';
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

Default.test('toggle', async ({ canvas, userEvent }) => {
  const radios = canvas.getAllByRole('radio');
  await expect(radios.at(0)).toBeChecked();
  await expect(radios.at(1)).not.toBeChecked();
  await expect(radios.at(2)).not.toBeChecked();

  await userEvent.click(canvas.getByRole('radio', { name: 'Option Two' }));
  await expect(radios.at(0)).not.toBeChecked();
  await expect(radios.at(1)).toBeChecked();
  await expect(radios.at(2)).not.toBeChecked();

  await userEvent.click(canvas.getByRole('radio', { name: 'Option Three' }));
  await expect(radios.at(0)).not.toBeChecked();
  await expect(radios.at(1)).not.toBeChecked();
  await expect(radios.at(2)).toBeChecked();
});

Default.test('toggle by label', async ({ canvas, userEvent }) => {
  const radios = canvas.getAllByRole('radio');
  const secondRadio = canvas.getByRole('radio', { name: 'Option Two' });

  await expect(secondRadio).toBe(radios.at(1));
  await userEvent.click(secondRadio);
  await expect(radios.at(0)).not.toBeChecked();
  await expect(radios.at(1)).toBeChecked();
  await expect(radios.at(2)).not.toBeChecked();
});

Default.test('toggled with keyboard', async ({ canvas, userEvent }) => {
  const radios = canvas.getAllByRole('radio');
  await userEvent.tab();
  await expect(radios.at(0)).toHaveFocus();
  await expect(radios.at(0)).toBeChecked();

  await userEvent.keyboard('[ArrowRight]');
  await userEvent.keyboard('[Space]');
  await expect(radios.at(1)).toHaveFocus();
  await expect(radios.at(1)).toBeChecked();

  await userEvent.keyboard('[ArrowLeft]');
  await userEvent.keyboard('[Space]');
  await expect(radios.at(0)).toHaveFocus();
  await expect(radios.at(0)).toBeChecked();
});

Default.test(
  'readonly mode',
  {
    decorators: [
      Story => (
        <ReadonlyProvider readonly>
          <Story />
        </ReadonlyProvider>
      )
    ]
  },
  async ({ canvas }) => {
    await expect(canvas.getByRole('radiogroup')).toHaveAttribute('data-disabled');
    await expect(canvas.getAllByRole('radio').at(0)).toHaveAttribute('aria-disabled', 'true');
  }
);

Default.test('disabled mode', { args: { disabled: true } }, async ({ canvas }) => {
  await expect(canvas.getByRole('radiogroup')).toHaveAttribute('data-disabled');
  await expect(canvas.getAllByRole('radio').at(0)).toHaveAttribute('aria-disabled', 'true');
});
