import preview from '../../../storybook/preview';
import { expect } from 'storybook/test';
import { ReadonlyProvider } from '@/context/useReadonly';
import { Button } from '@/components/common/button/button';
import { BasicField } from '@/components/common/field/field';
import { IvyIcons } from '@axonivy/ui-icons';
import { Input, InputGroup, PasswordInput, SearchInput } from './input';

const meta = preview.meta({
  title: 'Common/Input',
  component: Input,
  args: {
    disabled: false
  }
});

export const Default = meta.story({
  render: props => <Input type='email' placeholder='Email' {...props} />
});

export const WithLabel = meta.story({
  render: props => (
    <BasicField label='Name'>
      <Input {...props} />
    </BasicField>
  )
});

export const WithButton = meta.story({
  render: props => (
    <BasicField label='Name'>
      <InputGroup>
        <Input {...props} />
        <Button type='submit' icon={IvyIcons.ListSearch} />
      </InputGroup>
    </BasicField>
  )
});

export const File = meta.story({
  render: props => (
    <BasicField label='File'>
      <Input type='file' {...props} />
    </BasicField>
  )
});

export const Password = meta.type<{ args: { value?: string; onChange?: (change: string) => void } }>().story({
  render: props => (
    <BasicField label='Password'>
      <PasswordInput {...props} />
    </BasicField>
  )
});

export const Search = meta.story({
  render: () => <SearchInput placeholder='Search...' />
});

WithLabel.test('by label', async ({ canvas, userEvent }) => {
  const label = canvas.getByText('Name');
  const input = canvas.getByRole('textbox');
  await expect(input).not.toHaveFocus();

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

Search.test('search', async ({ canvas, userEvent }) => {
  const input = canvas.getByRole('textbox');
  await expect(canvas.queryByRole('button', { name: 'Clean' })).not.toBeInTheDocument();
  await expect(input).toHaveAttribute('placeholder', 'Search...');

  await userEvent.type(input, 'test');
  await expect(input).toHaveValue('test');
  const cleanBtn = canvas.getByRole('button', { name: 'Clean' });
  await expect(cleanBtn).toBeVisible();

  await userEvent.click(cleanBtn);
  await expect(input).toHaveValue('');
});

Search.test(
  'search readonly',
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
    await expect(canvas.getByRole('textbox')).not.toBeDisabled();
  }
);

Password.test('password', async ({ canvas, userEvent }) => {
  const input = canvas.getByLabelText('Password');
  await expect(input).toHaveAttribute('type', 'password');
  await userEvent.click(canvas.getByRole('button', { name: 'Show password' }));
  await expect(input).toHaveAttribute('type', 'text');
});
