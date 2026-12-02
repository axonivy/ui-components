import preview from '../../../storybook/preview';
import { BasicCheckbox, Checkbox, type BasicCheckboxProps } from './checkbox';

const meta = preview.type<{ args: BasicCheckboxProps }>().meta({
  title: 'Common/Checkbox',
  component: Checkbox,
  args: {
    label: 'Accept terms and conditions',
    disabled: false
  }
});

export const Default = meta.story({
  render: props => <BasicCheckbox {...props} />
});
