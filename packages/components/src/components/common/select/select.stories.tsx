import preview from '../../../storybook/preview';
import { expect, screen, waitFor } from 'storybook/test';
import { ReadonlyProvider } from '@/context/useReadonly';
import { BasicField } from '@/components/common/field/field';
import { Fragment, useState } from 'react';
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

const fruits = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'blueberry', label: 'Blueberry' },
  { value: 'grapes', label: 'Grapes' },
  { value: 'pineapple', label: 'Pineapple' }
];

export const Default = meta.story({
  render: props => (
    <Select items={fruits} {...props}>
      <SelectTrigger>
        <SelectValue placeholder='Select a fruit' />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Fruits</SelectLabel>
          {fruits.map(fruit => (
            <SelectItem key={fruit.value} value={fruit.value}>
              {fruit.label}
            </SelectItem>
          ))}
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

const timezones = [
  {
    label: 'North America',
    items: [
      { value: 'est', label: 'Eastern Standard Time (EST)' },
      { value: 'cst', label: 'Central Standard Time (CST)' },
      { value: 'mst', label: 'Mountain Standard Time (MST)' },
      { value: 'pst', label: 'Pacific Standard Time (PST)' },
      { value: 'akst', label: 'Alaska Standard Time (AKST)' },
      { value: 'hst', label: 'Hawaii Standard Time (HST)' }
    ]
  },
  {
    label: 'Europe & Africa',
    items: [
      { value: 'gmt', label: 'Greenwich Mean Time (GMT)' },
      { value: 'cet', label: 'Central European Time (CET)' },
      { value: 'eet', label: 'Eastern European Time (EET)' },
      { value: 'west', label: 'Western European Summer Time (WEST)' },
      { value: 'cat', label: 'Central Africa Time (CAT)' },
      { value: 'eat', label: 'East Africa Time (EAT)' }
    ]
  },
  {
    label: 'Asia',
    items: [
      { value: 'msk', label: 'Moscow Time (MSK)' },
      { value: 'ist', label: 'India Standard Time (IST)' },
      { value: 'cst_china', label: 'China Standard Time (CST)' },
      { value: 'jst', label: 'Japan Standard Time (JST)' },
      { value: 'kst', label: 'Korea Standard Time (KST)' },
      { value: 'ist_indonesia', label: 'Indonesia Central Standard Time (WITA)' }
    ]
  },
  {
    label: 'Australia & Pacific',
    items: [
      { value: 'awst', label: 'Australian Western Standard Time (AWST)' },
      { value: 'acst', label: 'Australian Central Standard Time (ACST)' },
      { value: 'aest', label: 'Australian Eastern Standard Time (AEST)' },
      { value: 'nzst', label: 'New Zealand Standard Time (NZST)' },
      { value: 'fjt', label: 'Fiji Time (FJT)' }
    ]
  },
  {
    label: 'South America',
    items: [
      { value: 'art', label: 'Argentina Time (ART)' },
      { value: 'bot', label: 'Bolivia Time (BOT)' },
      { value: 'brt', label: 'Brasilia Time (BRT)' },
      { value: 'clt', label: 'Chile Standard Time (CLT)' }
    ]
  }
];

export const Scrollable = meta.story({
  render: props => (
    <BasicField label='Name'>
      <Select items={timezones.flatMap(group => group.items)} {...props}>
        <SelectTrigger>
          <SelectValue placeholder='Select a timezone' />
        </SelectTrigger>
        <SelectContent>
          {timezones.map((group, index) => (
            <Fragment key={group.label}>
              {index > 0 && <SelectSeparator />}
              <SelectGroup>
                <SelectLabel>{group.label}</SelectLabel>
                {group.items.map(zone => (
                  <SelectItem key={zone.value} value={zone.value}>
                    {zone.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </Fragment>
          ))}
        </SelectContent>
      </Select>
    </BasicField>
  )
});

Default.test('select', async ({ canvas, userEvent }) => {
  const input = canvas.getByRole('combobox');
  await expect(input).toHaveTextContent('Select a fruit');
  await waitFor(async () => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());

  await userEvent.click(input);
  await waitFor(async () => {
    await expect(screen.getByRole('listbox')).toBeVisible();
  });
  await expect(screen.getByRole('group')).toHaveTextContent('Fruits');
  await expect(await screen.findAllByRole('option')).toHaveLength(5);

  await userEvent.click(screen.getByRole('option', { name: 'Apple' }));
  await expect(input).toHaveTextContent('Apple');
});

Default.test('select can be handled with keyboard', async ({ canvas, userEvent }) => {
  const select = canvas.getByRole('combobox');
  await userEvent.keyboard('[Tab]');
  await expect(select).toHaveFocus();
  await expect(select).toHaveAttribute('aria-expanded', 'false');

  await userEvent.keyboard('[Enter]');
  await waitFor(async () => expect(select).toHaveAttribute('aria-expanded', 'true'));
  await waitFor(async () => expect(screen.getByRole('listbox')).toBeVisible());
  await waitFor(async () => expect(screen.getByRole('option', { name: 'Apple' })).toBeVisible());
  await userEvent.keyboard('[Home][Enter]');
  await waitFor(async () => expect(select).toHaveAttribute('aria-expanded', 'false'));
  await waitFor(async () => expect(select).toHaveTextContent('Apple'));
  await userEvent.keyboard('[Space]');
  await waitFor(async () => expect(select).toHaveAttribute('aria-expanded', 'true'));
  await waitFor(async () => expect(screen.getByRole('listbox')).toBeVisible());

  const option1 = await screen.findByRole('option', { name: 'Apple' });
  const option2 = screen.getByRole('option', { name: 'Banana' });
  await waitFor(async () => expect(option1).toHaveAttribute('aria-selected', 'true'));
  await expect(option2).toHaveAttribute('aria-selected', 'false');
  await expect(option1).toHaveAttribute('data-highlighted');
  await expect(option2).not.toHaveAttribute('data-highlighted');
  await waitFor(async () => expect(option1).toHaveFocus());

  await userEvent.keyboard('[ArrowDown]');
  await waitFor(async () => expect(option1).not.toHaveAttribute('data-highlighted'));
  await waitFor(async () => expect(option2).toHaveAttribute('data-highlighted'));

  await userEvent.keyboard('[Enter]');
  await waitFor(async () => expect(select).toHaveAttribute('aria-expanded', 'false'));
  await expect(select).toHaveTextContent('Banana');
});

UnknownValue.test('unknown value', async ({ canvas, userEvent }) => {
  const input = canvas.getByRole('combobox');
  await expect(input).toHaveTextContent('grapes');

  await userEvent.click(input);
  await waitFor(async () => expect(input).toHaveAttribute('aria-expanded', 'true'));
  await expect(await screen.findAllByRole('option')).toHaveLength(3);
});

EmptyValue.test('empty value', async ({ canvas, userEvent }) => {
  const input = canvas.getByRole('combobox');
  await expect(input).toHaveTextContent('Placeholder');

  await userEvent.click(input);
  await expect(await screen.findAllByRole('option')).toHaveLength(2);

  await userEvent.click(screen.getByRole('option', { name: 'Apple' }));
  await waitFor(async () => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
  await expect(input).toHaveTextContent('Apple');

  await userEvent.click(input);
  await expect(await screen.findAllByRole('option')).toHaveLength(3);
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

Default.test('chevron is vertically centered', async ({ canvas }) => {
  const select = canvas.getByRole('combobox');
  const icon = select.querySelector<HTMLElement>('.ivy-chevron');
  await expect(icon).not.toBeNull();
  if (!icon) throw new Error('Select chevron is missing');
  const triggerBounds = select.getBoundingClientRect();
  const iconBounds = icon.getBoundingClientRect();
  await expect(Math.abs((triggerBounds.top + triggerBounds.bottom - iconBounds.top - iconBounds.bottom) / 2)).toBeLessThanOrEqual(1);
  await expect(icon.parentElement).toBe(select);
  await expect(icon).toBeEmptyDOMElement();
});

Scrollable.test('grouped items display their label after selection', async ({ canvas, userEvent }) => {
  const select = canvas.getByRole('combobox');
  await userEvent.click(select);
  await userEvent.click(await screen.findByRole('option', { name: 'Japan Standard Time (JST)' }));
  await expect(select).toHaveTextContent('Japan Standard Time (JST)');
});

Scrollable.test('list scrolls and hover arrows reach offscreen items', async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole('combobox'));
  const list = await screen.findByRole('listbox');
  await waitFor(async () => expect(list.scrollHeight).toBeGreaterThan(list.clientHeight));
  const popup = list.closest('.ui-select-content');
  if (!popup) throw new Error('Select popup is missing');
  await expect(popup.scrollHeight).toBeLessThanOrEqual(popup.clientHeight + 1);
  await waitFor(async () => expect(popup.querySelector('[data-direction=down]')).not.toBeNull());
  const down = popup.querySelector<HTMLElement>('[data-direction=down]');
  if (!down) throw new Error('Scroll-down arrow is missing');
  await waitFor(async () => expect(down).toBeVisible());
  down.dispatchEvent(new MouseEvent('mousemove', { bubbles: true, movementY: 1 }));
  await waitFor(async () => expect(list.scrollTop).toBeGreaterThan(0));
  await userEvent.unhover(down);
  await userEvent.keyboard('[End]');
  const last = screen.getByRole('option', { name: 'Chile Standard Time (CLT)' });
  await waitFor(async () => {
    await expect(last).toHaveFocus();
    await expect(last.getBoundingClientRect().bottom).toBeLessThanOrEqual(list.getBoundingClientRect().bottom + 1);
  });
  await userEvent.keyboard('[Enter]');
  await expect(canvas.getByRole('combobox')).toHaveTextContent('Chile Standard Time (CLT)');
});
