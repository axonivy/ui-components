import preview from '../../../storybook/preview';
import { expect } from 'storybook/test';
import { ReadonlyProvider } from '@/context/useReadonly';
import { IvyIcons } from '@axonivy/ui-icons';
import { BasicSwitch, Switch } from './switch';

const meta = preview.meta({
  title: 'Common/Switch',
  component: Switch,
  argTypes: {
    size: { control: 'select', options: [undefined, 'small', 'large'] }
  },
  args: {
    disabled: false,
    size: undefined
  }
});

export const Default = meta.type<{ args: { label?: string } }>().story({
  render: ({ label, ...props }) => <BasicSwitch {...props} label={label || 'Airplane Mode'} />
});

export const WithIcon = meta.story({
  render: ({ ...props }) => <Switch {...props} icon={{ icon: IvyIcons.Eye }} size='large' />
});

Default.test('toggle', async ({ canvas, userEvent }) => {
  const input = canvas.getByRole('switch');
  await expect(input).not.toBeChecked();

  await userEvent.click(input);
  await expect(input).toBeChecked();

  await userEvent.click(input);
  await expect(input).not.toBeChecked();
});

Default.test('toggle by label', async ({ canvas, userEvent }) => {
  const input = canvas.getByRole('switch');
  await expect(input).not.toBeChecked();

  await expect(canvas.getByLabelText('Airplane Mode')).toBe(input);
  await userEvent.click(input);
  await expect(input).toBeChecked();
});

Default.test('toggled with keyboard', async ({ canvas, userEvent }) => {
  const input = canvas.getByRole('switch');
  await userEvent.tab();
  await expect(input).toHaveFocus();
  await expect(input).not.toBeChecked();

  await userEvent.keyboard('[Space]');
  await expect(input).toBeChecked();

  await userEvent.keyboard('[Enter]');
  await expect(input).not.toBeChecked();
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
    await expect(canvas.getByRole('switch')).toHaveAttribute('aria-disabled', 'true');
  }
);

Default.test('disabled mode', { args: { disabled: true, checked: true } }, async ({ canvas }) => {
  await expect(canvas.getByRole('switch')).toHaveAttribute('aria-disabled', 'true');
});
