import preview from '../../../storybook/preview';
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
