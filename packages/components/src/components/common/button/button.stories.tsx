import preview from '../../../storybook/preview';
import { Flex } from '@/components/common/flex/flex';
import { IvyIcons } from '@axonivy/ui-icons';
import { Button } from './button';

const meta = preview.meta({
  title: 'Common/Button',
  component: Button,
  argTypes: {
    variant: { type: 'string', control: 'select', options: [undefined, 'primary', 'primary-outline', 'outline'] },
    size: { type: 'string', control: 'select', options: [undefined, 'xl', 'large', 'small'] },
    icon: { type: 'string', control: 'select', options: Object.values(IvyIcons) }
  },
  args: {
    disabled: false,
    variant: undefined,
    size: undefined,
    icon: undefined,
    toggle: false,
    spin: false
  }
});

export const Default = meta.story({
  args: {
    variant: 'outline'
  },
  render: props => <Button {...props}>Click</Button>
});

export const WithIcon = meta.story({
  args: {
    icon: IvyIcons.Home
  },
  render: props => <Button {...props}>Home</Button>
});

export const Loading = meta.story({
  args: {
    icon: IvyIcons.Spinner,
    spin: true,
    disabled: true,
    variant: 'primary'
  },
  render: props => <Button {...props}>Loading</Button>
});

export const IconOnly = meta.story({
  args: {
    icon: IvyIcons.Home,
    size: undefined
  },
  render: props => <Button {...props} />
});

export const Group = meta.story({
  render: props => (
    <Flex direction='row' gap={1}>
      <Button {...props} icon={IvyIcons.Selector} />
      <Button {...props} icon={IvyIcons.MultiSelection} />
    </Flex>
  )
});
