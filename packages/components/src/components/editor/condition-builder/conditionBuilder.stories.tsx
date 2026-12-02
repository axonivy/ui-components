import preview from '../../../storybook/preview';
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
