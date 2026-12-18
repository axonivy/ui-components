import preview from '../../../storybook/preview';
import { expect, screen, waitFor } from 'storybook/test';
import { Button } from '@/components/common/button/button';
import { IvyIcons } from '@axonivy/ui-icons';
import { Popover, PopoverArrow, PopoverClose, PopoverContent, PopoverTrigger } from './popover';

const meta = preview.meta({
  title: 'Common/Popover',
  component: Popover
});

export const Default = meta.story({
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant='outline'>Open popover</Button>
      </PopoverTrigger>
      <PopoverContent collisionPadding={20}>
        helloasdfasdfasdfasdfasdfdsafadsfsadfdsafsahelloasdfasdfasdfas dfasdfdsafadsfsadfdsafsahelloasdfasdfasdfasdfasdfdsafadsfsadfdsaf
        sahelloasdfasdfasdfasdfasdfdsafadsfsadfdsafsahelloasdfasdfasdfasdfasdfdsafadsfsadfdsafsa
        <PopoverArrow />
      </PopoverContent>
    </Popover>
  )
});

export const WithClose = meta.story({
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant='outline'>Open popover</Button>
      </PopoverTrigger>
      <PopoverContent collisionPadding={20}>
        helloasdfasdfasdfasdfasdfdsafadsfsadfdsafsahelloasdfasdfasdfas dfasdfdsafadsfsadfdsafsahelloasdfasdfasdfasdfasdfdsafadsfsadfdsaf
        sahelloasdfasdfasdfasdfasdfdsafadsfsadfdsafsahelloasdfasdfasdfasdfasdfdsafadsfsadfdsafsa
        <PopoverClose aria-label='Close popover' />
        <PopoverArrow />
      </PopoverContent>
    </Popover>
  )
});

export const WithContainer = meta.story({
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant='outline'>Open popover</Button>
      </PopoverTrigger>
      <PopoverContent collisionPadding={20} container={document.getElementById('storybook-root')}>
        helloasdfasdfasdfasdfasdfdsafadsfsadfdsafsahelloasdfasdfasdfas dfasdfdsafadsfsadfdsafsahelloasdfasdfasdfasdfasdfdsafadsfsadfdsaf
        sahelloasdfasdfasdfasdfasdfdsafadsfsadfdsafsahelloasdfasdfasdfasdfasdfdsafadsfsadfdsafsa
        <PopoverClose asChild>
          <Button size='small' icon={IvyIcons.Close} />
        </PopoverClose>
        <PopoverArrow />
      </PopoverContent>
    </Popover>
  )
});

WithClose.test('open and close', async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole('button', { name: 'Open popover' });
  await userEvent.click(trigger);
  await expect(screen.getByRole('dialog')).toBeVisible();
  await userEvent.click(screen.getByRole('button', { name: 'Close popover' }));
  await waitFor(async () => {
    await expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
  await expect(trigger).toHaveFocus();
});
