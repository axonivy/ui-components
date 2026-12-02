import preview from '../../../storybook/preview';
import { expect, fn, screen, waitFor } from 'storybook/test';
import { ReadonlyProvider } from '@/context/useReadonly';
import { BasicField } from '@/components/common/field/field';
import { Flex } from '@/components/common/flex/flex';
import { IvyIcon } from '@/components/common/icon/icon';
import { vars } from '@/styles/theme.css';
import { IvyIcons } from '@axonivy/ui-icons';
import { Combobox, type ComboboxOption } from './combobox';

const meta = preview.meta({
  title: 'Common/Combobox',
  component: Combobox,
  args: {
    disabled: false
  }
});

const languages = [
  { label: 'English', value: 'en', icon: IvyIcons.Receive, info: 'this is additional info' },
  { label: 'French', value: 'fr', icon: IvyIcons.Check, info: 'crazy language' },
  { label: 'German', value: 'de' },
  { label: 'Spanish', value: 'es' },
  { label: 'Portuguese', value: 'pt' },
  { label: 'Russian', value: 'ru' },
  { label: 'Japanese', value: 'ja' },
  { label: 'Korean', value: 'ko' },
  { label: 'Chinese', value: 'zh' },
  { label: 'Italian', value: 'it' },
  { label: 'Dutch', value: 'nl' },
  { label: 'Swedish', value: 'sv' }
];

export const Default = meta.type<{ args: { disabled: boolean; value?: string; onChange?: (value: string) => void } }>().story({
  render: ({ disabled, value = '', onChange = () => {} }) => (
    <Combobox value={value} onChange={onChange} options={languages} disabled={disabled} />
  )
});

type ExtendedComboboxOption = ComboboxOption & {
  label: string;
  info?: string;
  icon?: IvyIcons;
};

export const WithExtendedItem = meta.type<{ args: { disabled: boolean } }>().story({
  render: ({ disabled }: { disabled: boolean }) => {
    const extendedOptionFilter = ({ value, label, info }: ExtendedComboboxOption, input?: string) => {
      if (!input) {
        return true;
      }
      const filterIncludes = (value?: string) => (value ? value.toLocaleLowerCase().includes(input.toLowerCase()) : false);
      return filterIncludes(value) || filterIncludes(label) || filterIncludes(info);
    };

    return (
      <Combobox
        value=''
        onChange={() => {}}
        options={languages}
        disabled={disabled}
        itemRender={option => <ExtendedComboboxItem {...option} />}
        optionFilter={extendedOptionFilter}
      />
    );
  }
} as never);

const ExtendedComboboxItem = ({ icon, label, info }: ExtendedComboboxOption) => (
  <Flex gap={1} alignItems='center'>
    {icon && <IvyIcon icon={icon} />}
    <span>{label}</span>
    <span style={{ color: vars.color.n700 }}>{info}</span>
  </Flex>
);

export const WithFieldset = meta.type<{ args: { disabled: boolean } }>().story({
  render: ({ disabled }: { disabled: boolean }) => (
    <BasicField label='Many entries' message={{ message: 'this is a warning', variant: 'warning' }}>
      <Combobox value='' onChange={() => {}} options={[...languages, ...languages]} disabled={disabled} />
    </BasicField>
  )
} as never);

Default.test('open / close', async ({ canvas, userEvent }) => {
  const input = canvas.getByRole('combobox');
  const trigger = canvas.getByRole('button', { name: 'toggle menu' });
  await expect(input).toHaveAttribute('aria-expanded', 'false');
  await expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

  await userEvent.click(trigger);
  await expect(input).toHaveAttribute('aria-expanded', 'true');
  await expect(screen.getByRole('dialog')).toHaveTextContent('en');
  await expect(screen.getAllByRole('option')).toHaveLength(12);

  await userEvent.click(trigger);
  await expect(input).toHaveAttribute('aria-expanded', 'false');
  await waitFor(async () => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
});

Default.test('select', async ({ canvas, userEvent }) => {
  const input = canvas.getByRole('combobox');
  const trigger = canvas.getByRole('button', { name: 'toggle menu' });

  await userEvent.click(trigger);
  await userEvent.click(screen.getByRole('option', { name: 'fr' }));
  await waitFor(async () => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  await expect(input).toHaveValue('fr');
});

Default.test('keyboard', async ({ canvas, userEvent }) => {
  const input = canvas.getByRole('combobox');
  await userEvent.tab();
  await expect(input).toHaveFocus();

  await userEvent.keyboard('e');
  await expect(screen.getAllByRole('option')).toHaveLength(3);

  await userEvent.keyboard('[ArrowDown]');
  await expect(screen.getAllByRole('option')[0]).toHaveAttribute('data-highlighted');
  await expect(screen.getAllByRole('option')[1]).not.toHaveAttribute('data-highlighted');

  await userEvent.keyboard('[Enter]');
  await expect(input).toHaveValue('en');
});

WithExtendedItem.test('custom item and filter', async ({ canvas, userEvent }) => {
  const input = canvas.getByRole('combobox');
  await userEvent.type(input, 'crazy');
  await expect(screen.getAllByRole('option')).toHaveLength(1);

  await userEvent.click(screen.getByRole('option'));
  await expect(input).toHaveValue('fr');
});

Default.test('unknown input will not update', { args: { value: 'test', onChange: fn() } }, async ({ canvas, userEvent, args }) => {
  const input = canvas.getByRole('combobox');
  await expect(input).toHaveValue('test');
  await userEvent.clear(input);
  await userEvent.type(input, '123');
  await expect(input).toHaveValue('123');
  await expect(args.onChange).not.toHaveBeenCalled();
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
