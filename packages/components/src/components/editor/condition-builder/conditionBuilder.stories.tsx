import preview from '../../../storybook/preview';
import { expect } from 'storybook/test';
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
