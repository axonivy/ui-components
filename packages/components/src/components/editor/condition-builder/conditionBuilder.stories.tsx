import preview from '../../../storybook/preview';
import { expect, screen, waitFor } from 'storybook/test';
import { Flex } from '@/components/common/flex/flex';
import { vars } from '@/styles/theme.css';
import { useState } from 'react';
import { generateConditionString, logicOperators, operators } from './condition-builder-utils';
import { ConditionBuilder } from './conditionBuilder';

const meta = preview.meta({
  title: 'Editor/ConditionBuilder',
  component: ConditionBuilder
});

export const Default = meta.story({
  render: () => {
    const [condition, setCondition] = useState<string>();
    return (
      <Flex direction='column' gap={2}>
        <ConditionBuilder
          onChange={setCondition}
          generateConditionString={generateConditionString}
          logicOperators={logicOperators}
          operators={operators}
        />
        <pre style={{ border: vars.border.basic, maxHeight: '80px', padding: vars.padding.input, borderRadius: vars.border.r2 }}>
          {condition}
        </pre>
      </Flex>
    );
  }
});

Default.test('editing arguments updates generated condition', async ({ canvas, userEvent }) => {
  const [leftArgument, rightArgument] = canvas.getAllByRole('textbox');
  if (!leftArgument || !rightArgument) throw new Error('Expected two condition arguments');
  await userEvent.type(leftArgument, 'in.name');
  await userEvent.type(rightArgument, 'Alice');
  await expect(canvas.getByText('in.name == "Alice"')).toBeVisible();
});

Default.test('add and remove a condition', async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole('button', { name: 'Add Condition' }));
  await expect(canvas.getAllByRole('textbox')).toHaveLength(4);
  await expect(canvas.getByText('"" == "" && "" == ""')).toBeVisible();
  const removeSecondCondition = canvas.getAllByRole('button', { name: 'Remove Condition' })[1];
  if (!removeSecondCondition) throw new Error('Expected a second condition');
  await userEvent.click(removeSecondCondition);
  await expect(canvas.getAllByRole('textbox')).toHaveLength(2);
  await expect(canvas.getByText('"" == ""')).toBeVisible();
});

// Selects have no labels yet; match their displayed value while clicking the trigger, not its pointer-inert span.
const comboboxWithValue = (canvas: Pick<typeof screen, 'getAllByRole'>, value: string) => {
  const combobox = canvas.getAllByRole('combobox').find(element => element.textContent === value);
  if (!combobox) throw new Error(`Expected a combobox displaying "${value}"`);
  return combobox;
};

const selectOptionWithKeyboard = async (
  user: { keyboard: (keys: string) => Promise<void> },
  combobox: HTMLElement,
  options: string[],
  value: string
) => {
  const targetIndex = options.indexOf(value);
  if (targetIndex < 0) throw new Error(`Expected "${value}" in the combobox options`);

  const currentValue = combobox.textContent?.trim();
  if (!currentValue) throw new Error('Expected the combobox to show its current value');

  combobox.focus();
  await user.keyboard('[Enter]');
  await waitFor(async () => expect(combobox).toHaveAttribute('aria-expanded', 'true'));
  await waitFor(async () => expect(screen.getByRole('option', { name: currentValue })).toHaveFocus());
  await user.keyboard('[Home]');
  for (let index = 0; index < targetIndex; index++) {
    await user.keyboard('[ArrowDown]');
  }
  await user.keyboard('[Enter]');
  await waitFor(async () => expect(combobox).toHaveAttribute('aria-expanded', 'false'));
};

Default.test('nested groups keep their conditions and logical operators when a group is removed', async ({ canvas, userEvent }) => {
  const conditionModes = ['Basic Condition', 'Nested Condition', 'Always True', 'Always False'];
  await selectOptionWithKeyboard(userEvent, comboboxWithValue(canvas, 'Basic Condition'), conditionModes, 'Nested Condition');
  await userEvent.click(canvas.getByRole('button', { name: 'Add Condition Group' }));
  const addCondition = canvas.getAllByRole('button', { name: 'Add Condition' })[1];
  if (!addCondition) throw new Error('Expected a second group');
  await userEvent.click(addCondition);

  const values = ['in.active', 'true', 'in.role', 'Admin', 'in.level', '5'];
  for (const [index, input] of canvas.getAllByRole('textbox').entries()) {
    await userEvent.type(input, values[index] ?? '');
  }
  await expect(canvas.getByText('(in.active == "true") && (in.role == "Admin" && in.level == "5")')).toBeVisible();

  const groupOperator = canvas.getAllByRole('combobox').find(element => element.textContent === 'and');
  if (!groupOperator) throw new Error('Expected an operator between groups');
  await selectOptionWithKeyboard(userEvent, groupOperator, ['and', 'or'], 'or');
  await selectOptionWithKeyboard(userEvent, comboboxWithValue(canvas, 'and'), ['and', 'or'], 'or');
  await expect(canvas.getByText('(in.active == "true") || (in.role == "Admin" || in.level == "5")')).toBeVisible();

  await selectOptionWithKeyboard(userEvent, comboboxWithValue(canvas, 'Nested Condition'), conditionModes, 'Basic Condition');
  await expect(canvas.getAllByRole('textbox')).toHaveLength(2);
  await expect(canvas.getByText('in.active == "true"')).toBeVisible();
  await selectOptionWithKeyboard(userEvent, comboboxWithValue(canvas, 'Basic Condition'), conditionModes, 'Nested Condition');
  await expect(canvas.getByText('(in.active == "true") || (in.role == "Admin" || in.level == "5")')).toBeVisible();

  const removeFirstGroup = canvas.getAllByRole('button', { name: 'Remove Group' })[0];
  if (!removeFirstGroup) throw new Error('Expected a group to remove');
  await userEvent.click(removeFirstGroup);
  await expect(canvas.getAllByRole('textbox')).toHaveLength(4);
  await expect(canvas.getByText('Group 1')).toBeVisible();
  await expect(canvas.queryByText('Group 2')).not.toBeInTheDocument();
  await expect(canvas.getByText('in.role == "Admin" || in.level == "5"')).toBeVisible();
});

Default.test('all groups can be removed and a new condition can be created', async ({ canvas, userEvent }) => {
  const conditionModes = ['Basic Condition', 'Nested Condition', 'Always True', 'Always False'];
  await selectOptionWithKeyboard(userEvent, comboboxWithValue(canvas, 'Basic Condition'), conditionModes, 'Nested Condition');
  await userEvent.click(canvas.getByRole('button', { name: 'Remove Group' }));
  await expect(canvas.queryByRole('textbox')).not.toBeInTheDocument();
  await expect(canvas.queryByText('Group 1')).not.toBeInTheDocument();

  await selectOptionWithKeyboard(userEvent, comboboxWithValue(canvas, 'Nested Condition'), conditionModes, 'Basic Condition');
  await userEvent.click(canvas.getByRole('button', { name: 'Add Condition' }));
  await expect(canvas.getAllByRole('textbox')).toHaveLength(2);
  await expect(canvas.getByText('"" == ""')).toBeVisible();
});

Default.test('constant modes hide the editor and preserve conditions when switching back', async ({ canvas, userEvent }) => {
  const argument = canvas.getAllByRole('textbox')[0];
  if (!argument) throw new Error('Expected a condition argument');
  await userEvent.type(argument, 'in.active');

  const conditionModes = ['Basic Condition', 'Nested Condition', 'Always True', 'Always False'];
  await selectOptionWithKeyboard(userEvent, comboboxWithValue(canvas, 'Basic Condition'), conditionModes, 'Always True');
  await expect(canvas.getByText('true', { exact: true })).toBeVisible();
  await expect(canvas.queryByRole('textbox')).not.toBeInTheDocument();
  await expect(canvas.queryByRole('button', { name: 'Add Condition' })).not.toBeInTheDocument();

  await selectOptionWithKeyboard(userEvent, comboboxWithValue(canvas, 'Always True'), conditionModes, 'Always False');
  await expect(canvas.getByText('false', { exact: true })).toBeVisible();
  await expect(canvas.queryByRole('textbox')).not.toBeInTheDocument();

  await selectOptionWithKeyboard(userEvent, comboboxWithValue(canvas, 'Always False'), conditionModes, 'Basic Condition');
  await expect(canvas.getByDisplayValue('in.active')).toBeVisible();
  await expect(canvas.getByText('in.active == ""')).toBeVisible();
});

Default.test('unary operators hide the second argument without losing its value', async ({ canvas, userEvent }) => {
  const [leftArgument, rightArgument] = canvas.getAllByRole('textbox');
  if (!leftArgument || !rightArgument) throw new Error('Expected two condition arguments');
  await userEvent.type(leftArgument, 'in.name');
  await userEvent.type(rightArgument, 'Alice');

  await userEvent.click(comboboxWithValue(canvas, 'equal to'));
  await userEvent.click(await screen.findByRole('option', { name: 'is empty' }));
  await expect(canvas.getAllByRole('textbox')).toHaveLength(1);
  await expect(canvas.getByText('in.name.isEmpty()')).toBeVisible();

  await userEvent.click(comboboxWithValue(canvas, 'is empty'));
  await userEvent.click(await screen.findByRole('option', { name: 'not equal to' }));
  await expect(canvas.getByDisplayValue('Alice')).toBeVisible();
  await expect(canvas.getByText('in.name != "Alice"')).toBeVisible();
});
