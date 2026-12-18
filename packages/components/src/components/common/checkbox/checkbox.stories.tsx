import preview from '../../../storybook/preview';
import { expect } from 'storybook/test';
import { ReadonlyProvider } from '@/context/useReadonly';
import { BasicCheckbox, Checkbox, type BasicCheckboxProps } from './checkbox';

const meta = preview.type<{ args: BasicCheckboxProps }>().meta({
  title: 'Common/Checkbox',
  component: Checkbox,
  args: {
    label: 'Accept terms and conditions',
    disabled: false
  }
});

export const Default = meta.story({
  render: props => <BasicCheckbox {...props} />
});

Default.test('toggled by box', async ({ canvas, userEvent }) => {
  const checkbox = canvas.getByRole('checkbox');
  await expect(checkbox).not.toBeChecked();

  await userEvent.click(checkbox);
  await expect(checkbox).toBeChecked();

  await userEvent.click(checkbox);
  await expect(checkbox).not.toBeChecked();
});

Default.test('toggled by label', async ({ canvas, userEvent }) => {
  const label = canvas.getByText('Accept terms and conditions', { selector: 'label' });
  const checkbox = canvas.getByRole('checkbox');
  await expect(checkbox).not.toBeChecked();

  await expect(canvas.getByLabelText('Accept terms and conditions')).toBe(checkbox);
  await userEvent.click(label);
  await expect(checkbox).toBeChecked();
});

Default.test('toggled with keyboard', async ({ canvas, userEvent }) => {
  const checkbox = canvas.getByRole('checkbox');
  await userEvent.tab();
  await expect(checkbox).toHaveFocus();
  await expect(checkbox).not.toBeChecked();

  await userEvent.keyboard('[Space]');
  await expect(checkbox).toBeChecked();

  await userEvent.keyboard('[Space]');
  await expect(checkbox).not.toBeChecked();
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
    await expect(canvas.getByRole('checkbox')).toHaveAttribute('aria-disabled', 'true');
  }
);

Default.test('disabled mode', { args: { disabled: true, checked: true } }, async ({ canvas }) => {
  await expect(canvas.getByRole('checkbox')).toHaveAttribute('aria-disabled', 'true');
});
