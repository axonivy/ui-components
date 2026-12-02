import preview from '../../../../storybook/preview';
import { expect } from 'storybook/test';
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

Default.test('header', { args: { title: 'test', icon: IvyIcons.InfoCircle } }, async ({ canvas }) => {
  await expect(canvas.getByText('test')).toBeInTheDocument();
  await expect(canvas.getByRole('button')).toHaveAccessibleName('Help');
});

WithMessages.test('messages', async ({ canvas }) => {
  await expect(canvas.getAllByRole('paragraph')).toHaveLength(3);
  await expect(canvas.getAllByRole('paragraph')[0]).toHaveAttribute('data-state', 'error');
  await expect(canvas.getAllByRole('paragraph')[0]).toHaveTextContent('Parameter code: Variable');
});
