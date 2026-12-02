import preview from '../../../storybook/preview';
import { expect, screen, waitFor } from 'storybook/test';
import { ReadonlyProvider } from '@/context/useReadonly';
import { BasicField } from '@/components/common/field/field';
import { useState } from 'react';
import {
  BasicSelect,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue
} from './select';

const meta = preview.meta({
  title: 'Common/Select',
  component: Select,
  args: {
    disabled: false
  }
});

export const Default = meta.story({
  render: props => (
    <Select {...props}>
      <SelectTrigger>
        <SelectValue placeholder='Select a fruit' />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          <SelectItem value='apple'>Apple</SelectItem>
          <SelectItem value='banana'>Banana</SelectItem>
          <SelectItem value='blueberry'>Blueberry</SelectItem>
          <SelectItem value='grapes'>Grapes</SelectItem>
          <SelectItem value='pineapple'>Pineapple</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
});

export const UnknownValue = meta.story({
  render: () => (
    <BasicSelect
      defaultValue='grapes'
      items={[
        { value: 'apple', label: 'Apple' },
        { value: 'banana', label: 'Bananaasf as fsa fasf asdfda fsadfasdf sadf dsfs f. fas fas fs f dfas   ads dfsd f' }
      ]}
    />
  )
});

export const AdditionalInfo = meta.story({
  render: () => (
    <BasicSelect
      defaultValue='apple'
      items={[
        { value: 'apple', label: 'Apple', info: 'This is an apple' },
        { value: 'banana', label: 'Banana', info: 'This is a banana' }
      ]}
    />
  )
});

export const EmptyValue = meta.story({
  render: () => {
    const [value, setValue] = useState('');
    return (
      <BasicSelect
        value={value}
        onValueChange={setValue}
        items={[
          { value: 'apple', label: 'Apple' },
          { value: 'banana', label: 'Banana' }
        ]}
        emptyItem={true}
        placeholder='Placeholder'
      />
    );
  }
});

export const WithFieldset = meta.story({
  render: () => (
    <BasicField label='Many entries' message={{ message: 'this is a error', variant: 'error' }}>
      <BasicSelect
        defaultValue='apple'
        items={[
          { value: 'apple', label: 'Apple' },
          { value: 'banana', label: 'Banana' }
        ]}
      />
    </BasicField>
  )
});

export const Scrollable = meta.story({
  render: props => (
    <BasicField label='Name'>
      <Select {...props}>
        <SelectTrigger>
          <SelectValue placeholder='Select a timezone' />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>North America</SelectLabel>
            <SelectItem value='est'>Eastern Standard Time (EST)</SelectItem>
            <SelectItem value='cst'>Central Standard Time (CST)</SelectItem>
            <SelectItem value='mst'>Mountain Standard Time (MST)</SelectItem>
            <SelectItem value='pst'>Pacific Standard Time (PST)</SelectItem>
            <SelectItem value='akst'>Alaska Standard Time (AKST)</SelectItem>
            <SelectItem value='hst'>Hawaii Standard Time (HST)</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Europe & Africa</SelectLabel>
            <SelectItem value='gmt'>Greenwich Mean Time (GMT)</SelectItem>
            <SelectItem value='cet'>Central European Time (CET)</SelectItem>
            <SelectItem value='eet'>Eastern European Time (EET)</SelectItem>
            <SelectItem value='west'>Western European Summer Time (WEST)</SelectItem>
            <SelectItem value='cat'>Central Africa Time (CAT)</SelectItem>
            <SelectItem value='eat'>East Africa Time (EAT)</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Asia</SelectLabel>
            <SelectItem value='msk'>Moscow Time (MSK)</SelectItem>
            <SelectItem value='ist'>India Standard Time (IST)</SelectItem>
            <SelectItem value='cst_china'>China Standard Time (CST)</SelectItem>
            <SelectItem value='jst'>Japan Standard Time (JST)</SelectItem>
            <SelectItem value='kst'>Korea Standard Time (KST)</SelectItem>
            <SelectItem value='ist_indonesia'>Indonesia Central Standard Time (WITA)</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Australia & Pacific</SelectLabel>
            <SelectItem value='awst'>Australian Western Standard Time (AWST)</SelectItem>
            <SelectItem value='acst'>Australian Central Standard Time (ACST)</SelectItem>
            <SelectItem value='aest'>Australian Eastern Standard Time (AEST)</SelectItem>
            <SelectItem value='nzst'>New Zealand Standard Time (NZST)</SelectItem>
            <SelectItem value='fjt'>Fiji Time (FJT)</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>South America</SelectLabel>
            <SelectItem value='art'>Argentina Time (ART)</SelectItem>
            <SelectItem value='bot'>Bolivia Time (BOT)</SelectItem>
            <SelectItem value='brt'>Brasilia Time (BRT)</SelectItem>
            <SelectItem value='clt'>Chile Standard Time (CLT)</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </BasicField>
  )
});

Default.test('select', async ({ canvas, userEvent }) => {
  const input = canvas.getByRole('combobox');
  await expect(input).toHaveTextContent('Select a fruit');
  await expect(screen.queryByRole('listbox')).not.toBeInTheDocument();

  await userEvent.click(input);
  await waitFor(async () => {
    await expect(screen.getByRole('listbox')).toBeVisible();
  });
  await expect(screen.getByRole('group')).toHaveTextContent('Fruits');
  await expect(screen.getAllByRole('option')).toHaveLength(5);

  await userEvent.keyboard('[Enter]');
  await expect(input).toHaveTextContent('Apple');
});

Default.test('select can be handled with keyboard', async ({ canvas, userEvent }) => {
  const select = canvas.getByRole('combobox');
  await userEvent.keyboard('[Tab]');
  await expect(select).toHaveFocus();
  await expect(screen.queryByRole('listbox')).not.toBeInTheDocument();

  await userEvent.keyboard('[Enter]');
  await expect(screen.getByRole('listbox')).toBeInTheDocument();
  await userEvent.keyboard('[Enter]');
  await expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  await userEvent.keyboard('[Space]');
  await expect(screen.getByRole('listbox')).toBeInTheDocument();

  const option1 = screen.getByRole('option', { name: 'Apple' });
  const option2 = screen.getByRole('option', { name: 'Banana' });
  await expect(option1).toHaveAttribute('data-state', 'checked');
  await expect(option2).toHaveAttribute('data-state', 'unchecked');
  await expect(option1).toHaveAttribute('data-highlighted');
  await expect(option2).not.toHaveAttribute('data-highlighted');
  await userEvent.keyboard('[ArrowDown]');
  await expect(option1).not.toHaveAttribute('data-highlighted');
  await expect(option2).toHaveAttribute('data-highlighted');

  await userEvent.keyboard('[Enter]');
  await expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  await expect(select).toHaveTextContent('Banana');
});

UnknownValue.test('unknown value', async ({ canvas, userEvent }) => {
  const input = canvas.getByRole('combobox');
  await expect(input).toHaveTextContent('grapes');

  await userEvent.click(input);
  await expect(screen.getAllByRole('option')).toHaveLength(3);
});

EmptyValue.test('empty value', async ({ canvas, userEvent }) => {
  const input = canvas.getByRole('combobox');
  await expect(input).toHaveTextContent('Placeholder');

  await userEvent.click(input);
  await expect(screen.getAllByRole('option')).toHaveLength(2);

  await userEvent.keyboard('[Enter]');
  await expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  await expect(input).toHaveTextContent('Apple');

  await userEvent.click(input);
  await expect(screen.getAllByRole('option')).toHaveLength(3);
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
