import preview from '../../../../storybook/preview';
import { Button } from '@/components/common/button/button';
import { Message } from '@/components/common/message/message';
import { IvyIcons } from '@axonivy/ui-icons';
import { SidebarHeader, SidebarMessages } from './header';

const meta = preview.meta({
  title: 'Editor/Sidebar/Header',
  component: SidebarHeader,
  argTypes: {
    icon: { control: 'select', options: Object.values(IvyIcons) }
  }
});

export const Default = meta.story({
  args: {
    icon: IvyIcons.UserDialog,
    title: 'User Dialog - Enter Request'
  },
  render: props => (
    <SidebarHeader {...props}>
      <Button icon={IvyIcons.Help} aria-label='Help' />
    </SidebarHeader>
  )
});

export const WithMessages = meta.story({
  args: {
    icon: undefined,
    title: 'User Dialog - Enter Request'
  },
  render: props => (
    <>
      <SidebarHeader {...props}>
        <Button icon={IvyIcons.Help} />
      </SidebarHeader>
      <SidebarMessages>
        <Message variant='error' message='Parameter code: Variable "asdf" cannot be resolved Instruction: asdf' />
        <Message variant='warning' message='This is a warning' />
        <Message
          variant='info'
          message='This is a very long message: bla bla bla bla bla bla bla bla bla bla bla bla bla bla bla bla bla bla bla bla bla bla bla '
        />
      </SidebarMessages>
    </>
  )
});
