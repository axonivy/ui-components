import preview from '../../../storybook/preview';
import { expect } from 'storybook/test';
import { Button } from '@/components/common/button/button';
import { IvyIcons } from '@axonivy/ui-icons';
import { PanelMessage } from './panelMessage';

const meta = preview.meta({
  title: 'Common/Message/PanelMessage',
  component: PanelMessage
});

export const Default = meta.story({
  args: {
    message: 'Nothing there yet. Select an Element to edit its properties.',
    mode: 'column'
  },
  argTypes: {
    mode: { type: 'string', control: 'select', options: ['column', 'row'] }
  },
  render: props => <PanelMessage {...props} />
});

export const Row = meta.story({
  args: {
    message: 'Drag first element inside the layout',
    mode: 'row'
  },
  render: props => <PanelMessage {...props} />
});

export const ErrorMessage = meta.story({
  args: {
    message: 'An error occured',
    mode: 'column',
    icon: IvyIcons.ErrorXMark
  },
  render: props => <PanelMessage {...props} />
});

export const WithButton = meta.story({
  args: {
    message: 'Nothing here yet, click button to add something',
    mode: 'column'
  },
  render: props => (
    <PanelMessage {...props}>
      <Button icon={IvyIcons.Plus} size='large' variant='primary'>
        Add Something
      </Button>
    </PanelMessage>
  )
});

WithButton.test('message and action are available', async ({ canvas, args }) => {
  await expect(canvas.getByText(args.message)).toBeVisible();
  await expect(canvas.getByRole('button', { name: 'Add Something' })).toBeEnabled();
});
