import preview from '../../../storybook/preview';
import { IvyIcons } from '@axonivy/ui-icons';
import { BasicSwitch, Switch } from './switch';

const meta = preview.meta({
  title: 'Common/Switch',
  component: Switch,
  argTypes: {
    size: { control: 'select', options: [undefined, 'small', 'large'] }
  },
  args: {
    disabled: false,
    size: undefined
  }
});

export const Default = meta.type<{ args: { label?: string } }>().story({
  render: ({ label, ...props }) => <BasicSwitch {...props} label={label || 'Airplane Mode'} />
});

export const WithIcon = meta.story({
  render: ({ ...props }) => <Switch {...props} icon={{ icon: IvyIcons.Eye }} size='large' />
});
