import preview from '../../../storybook/preview';
import { expect, waitFor } from 'storybook/test';
import { Flex } from '@/components/common/flex/flex';
import { IvyIcons } from '@axonivy/ui-icons';
import { Button } from '../button/button';
import { IvyIcon } from '../icon/icon';
import { Toaster, toast } from './toaster';

const meta = preview.meta({
  title: 'Common/Toaster',
  component: Toaster
});

const promise = (): Promise<{ name: string }> =>
  new Promise((resolve, reject) =>
    setTimeout(() => {
      if (Math.random() * 10 > 5) {
        resolve({ name: 'Sonner' });
      } else {
        reject('Random error');
      }
    }, 2000)
  );

export const Default = meta.story({
  render: (props, { globals }) => (
    <Flex direction='column' gap={2}>
      <Flex direction='row' gap={2}>
        <Button
          variant='outline'
          onClick={() =>
            toast('Event', {
              description: 'Sunday, December 03, 2023 at 9:00 AM',
              action: {
                label: 'Undo',
                onClick: () => alert('Undo')
              },
              closeButton: true
            })
          }
        >
          Show Event
        </Button>
        <Button
          variant='outline'
          onClick={() =>
            toast(
              <>
                <IvyIcon icon={IvyIcons.ErrorXMark} />
                Error
              </>
            )
          }
        >
          Custom React Event
        </Button>
        <Button
          variant='outline'
          onClick={() =>
            toast.promise(promise, {
              loading: 'Loading...',
              success: data => `${data.name} toast has been added`,
              error: reason => reason
            })
          }
        >
          Promise
        </Button>
      </Flex>
      <Flex direction='row' gap={2}>
        <Button variant='outline' icon={IvyIcons.ErrorXMark} onClick={() => toast.error('Error')}>
          Error
        </Button>
        <Button variant='outline' icon={IvyIcons.Caution} onClick={() => toast.warning('Warning')}>
          Warning
        </Button>
        <Button variant='outline' icon={IvyIcons.InfoCircle} onClick={() => toast.info('Info')}>
          Info
        </Button>
        <Button variant='outline' icon={IvyIcons.Check} onClick={() => toast.success('Success')}>
          Success
        </Button>
        <Button variant='outline' icon={IvyIcons.Redo} onClick={() => toast.loading('Loading...')}>
          Loading
        </Button>
      </Flex>
      <Toaster {...props} theme={globals.theme} />
    </Flex>
  )
});

Default.test('show and dismiss notification', async ({ canvas, userEvent }) => {
  await userEvent.click(canvas.getByRole('button', { name: 'Show Event' }));
  await waitFor(async () => {
    await expect(canvas.getByText('Sunday, December 03, 2023 at 9:00 AM')).toBeVisible();
  });
  await expect(canvas.getByRole('button', { name: 'Undo' })).toBeVisible();
  const closeToast = canvas.getByRole('button', { name: 'Close toast' });
  closeToast.focus();
  await expect(closeToast).toHaveFocus();
  await userEvent.keyboard('[Enter]');
  await waitFor(async () => {
    await expect(canvas.queryByText('Sunday, December 03, 2023 at 9:00 AM')).not.toBeInTheDocument();
  });
});
