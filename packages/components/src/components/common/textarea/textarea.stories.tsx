import preview from '../../../storybook/preview';
import { expect } from 'storybook/test';
import { ReadonlyProvider } from '@/context/useReadonly';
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

WithFieldset.test('by label', async ({ canvas, userEvent }) => {
  const label = canvas.getByText('Name');
  const input = canvas.getByRole('textbox');
  await expect(input).not.toHaveFocus();
  await expect(canvas.getByRole('paragraph')).toHaveTextContent('this is a warning');

  await expect(canvas.getByLabelText('Name')).toBe(input);
  await userEvent.click(label);
  await expect(input).toHaveFocus();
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
    await expect(canvas.getByRole('textbox')).toBeDisabled();
  }
);

Default.test('disabled mode', { args: { disabled: true } }, async ({ canvas }) => {
  await expect(canvas.getByRole('textbox')).toBeDisabled();
});

Default.test('auto resize off', async ({ canvas }) => {
  const input = canvas.getByRole('textbox');
  await expect(input).not.toHaveAttribute('style');
});

Default.test('auto resize on', { args: { autoResize: true } }, async ({ canvas, userEvent }) => {
  const input = canvas.getByRole('textbox');
  const lineHeight = Number.parseFloat(getComputedStyle(input).lineHeight);
  await expect(input).toHaveStyle({ height: `${lineHeight}px` });

  await userEvent.type(input, 'test\nsecond\nbla');
  await expect(input).toHaveValue('test\nsecond\nbla');
  await expect(input).toHaveStyle({ height: `${3 * lineHeight}px` });
});
