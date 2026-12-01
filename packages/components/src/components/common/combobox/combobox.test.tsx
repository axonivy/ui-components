import { composeStory } from '@storybook/react-vite';
import { customRender, screen, userEvent, waitFor } from 'test-utils';
import Meta, { Default, MultiCombobox, WithFieldset } from './combobox.stories';

const Combobox = composeStory(Default, Meta);
const MultiComboboxStory = composeStory(MultiCombobox, Meta);
const LabelCombobox = composeStory(WithFieldset, Meta);

test('open / close', async () => {
  customRender(<Combobox />);
  const input = screen.getByRole('combobox');
  const trigger = screen.getByRole('button');
  expect(input).toHaveAttribute('aria-expanded', 'false');
  expect(screen.queryByRole('listbox')).not.toBeInTheDocument();

  await userEvent.click(trigger);
  expect(input).toHaveAttribute('aria-expanded', 'true');
  expect(screen.getByRole('listbox')).toHaveTextContent('TypeScript');
  expect(screen.getAllByRole('option')).toHaveLength(11);

  await userEvent.click(trigger);
  expect(input).toHaveAttribute('aria-expanded', 'false');
  await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
});

test('select', async () => {
  customRender(<Combobox />);
  const input = screen.getByRole('combobox');
  const trigger = screen.getByRole('button');

  await userEvent.click(trigger);
  await userEvent.click(screen.getByRole('option', { name: 'TypeScript' }));
  await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
  expect(input).toHaveValue('TypeScript');
});

test('keyboard', async () => {
  customRender(<Combobox />);
  const input = screen.getByRole('combobox');
  await userEvent.tab();
  expect(input).toHaveFocus();

  await userEvent.keyboard('s');
  expect(screen.getAllByRole('option')).toHaveLength(4);

  await userEvent.keyboard('[ArrowDown]');
  expect(screen.getAllByRole('option')[0]).toHaveAttribute('data-highlighted');
  expect(screen.getAllByRole('option')[1]).not.toHaveAttribute('data-highlighted');

  await userEvent.keyboard('[Enter]');
  expect(input).toHaveValue('JavaScript');
});

test('unknown input will not update', async () => {
  customRender(<Combobox />);
  const input = screen.getByRole('combobox');
  await userEvent.type(input, '123');
  expect(input).toHaveValue('123');

  await userEvent.keyboard('[Enter]');
  expect(input).toHaveValue('');
});

test('readonly mode', () => {
  customRender(<Combobox />, { wrapperProps: { readonly: true } });
  expect(screen.getByRole('combobox')).toBeDisabled();
});

test('disabled mode', () => {
  customRender(<Combobox disabled={true} />);
  expect(screen.getByRole('combobox')).toBeDisabled();
});

test('label', async () => {
  customRender(<LabelCombobox />);
  const input = screen.getByRole('combobox', { name: 'Many entries' });
  expect(input).toBeInTheDocument();
});

test('multi select', async () => {
  customRender(<MultiComboboxStory />);
  const input = screen.getByRole('combobox');
  await userEvent.type(input, 'script');
  await userEvent.keyboard('[ArrowDown][Enter]');
  expect(input).toHaveAttribute('data-value', 'js');

  await userEvent.type(input, 'ru');
  await userEvent.keyboard('[ArrowDown][Enter]');
  expect(input).toHaveAttribute('data-value', 'js,ruby');

  expect(input).toHaveValue('');
});
