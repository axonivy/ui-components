import preview from '../../../storybook/preview';
import { expect, screen, waitFor } from 'storybook/test';
import { ReadonlyProvider } from '@/context/useReadonly';
import { BasicCombobox, BasicMultiCombobox, type BasicComboboxItem } from '@/components/common/combobox/combobox';
import { BasicField } from '@/components/common/field/field';

const meta = preview.meta({
  title: 'Common/BasicCombobox',
  component: BasicCombobox,
  args: {
    disabled: false
  }
});

export const Default = meta.story({
  render: ({ disabled }) => (
    <BasicCombobox items={langs} disabled={disabled} placeholder='Search for e.g. Typescript' emptyLabel='No language found' />
  )
});

export const MultiCombobox = meta.story({
  render: ({ disabled }) => {
    return (
      <BasicMultiCombobox
        items={langs}
        multiple
        disabled={disabled}
        placeholder='Search for e.g. Typescript'
        emptyLabel='No languages found'
      />
    );
  }
});

export const WithFieldset = meta.story({
  render: ({ disabled }) => (
    <BasicField label='Many entries' message={{ message: 'this is a warning', variant: 'warning' }}>
      <BasicCombobox items={[...langs]} disabled={disabled} />
    </BasicField>
  )
});

const langs: BasicComboboxItem[] = [
  { value: 'js', label: 'JavaScript' },
  { value: 'ts', label: 'TypeScript' },
  { value: 'py', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'cpp', label: 'C++' },
  { value: 'cs', label: 'C#' },
  { value: 'php', label: 'PHP' },
  { value: 'ruby', label: 'Ruby' },
  { value: 'go', label: 'Go' },
  { value: 'rust', label: 'Rust' },
  { value: 'swift', label: 'Swift' }
];

Default.test('open / close', async ({ canvas, userEvent }) => {
  const input = canvas.getByRole('combobox');
  const trigger = canvas.getByRole('button');
  await expect(input).toHaveAttribute('aria-expanded', 'false');
  await expect(screen.queryByRole('listbox')).not.toBeInTheDocument();

  await userEvent.click(trigger);
  await waitFor(async () => expect(input).toHaveAttribute('aria-expanded', 'true'));
  await expect(screen.getByRole('listbox')).toHaveTextContent('TypeScript');
  await expect(screen.getAllByRole('option')).toHaveLength(11);

  await userEvent.click(trigger);
  await waitFor(async () => expect(input).toHaveAttribute('aria-expanded', 'false'));
  await waitFor(async () => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
});

Default.test('select', async ({ canvas, userEvent }) => {
  const input = canvas.getByRole('combobox');
  const trigger = canvas.getByRole('button');

  await userEvent.click(trigger);
  await userEvent.click(await screen.findByRole('option', { name: 'TypeScript' }));
  await waitFor(async () => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
  await expect(input).toHaveValue('TypeScript');
});

Default.test('keyboard', async ({ canvas, userEvent }) => {
  const input = canvas.getByRole('combobox');
  await userEvent.tab();
  await expect(input).toHaveFocus();

  await userEvent.keyboard('s');
  await expect(screen.getAllByRole('option')).toHaveLength(4);

  await userEvent.keyboard('[ArrowDown]');
  await expect(screen.getAllByRole('option')[0]).toHaveAttribute('data-highlighted');
  await expect(screen.getAllByRole('option')[1]).not.toHaveAttribute('data-highlighted');

  await userEvent.keyboard('[Enter]');
  await expect(input).toHaveValue('JavaScript');
});

Default.test('unknown input will not update', async ({ canvas, userEvent }) => {
  const input = canvas.getByRole('combobox');
  await userEvent.type(input, '123');
  await expect(input).toHaveValue('123');

  await userEvent.keyboard('[Enter]');
  await userEvent.tab();
  await waitFor(async () => expect(input).toHaveValue(''));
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
    await expect(canvas.getByRole('combobox')).toBeDisabled();
  }
);

Default.test('disabled mode', { args: { disabled: true } }, async ({ canvas }) => {
  await expect(canvas.getByRole('combobox')).toBeDisabled();
});

WithFieldset.test('label', async ({ canvas }) => {
  const input = canvas.getByRole('combobox', { name: 'Many entries' });
  await expect(input).toBeInTheDocument();
});

MultiCombobox.test('multi select', async ({ canvas, userEvent }) => {
  const input = canvas.getByRole('combobox');
  await userEvent.type(input, 'script');
  await userEvent.keyboard('[ArrowDown][Enter]');
  await expect(input).toHaveAttribute('data-value', 'js');

  await userEvent.type(input, 'ru');
  await userEvent.keyboard('[ArrowDown][Enter]');
  await expect(input).toHaveAttribute('data-value', 'js,ruby');

  await expect(input).toHaveValue('');
});
