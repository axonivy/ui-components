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
  const popover = await screen.findByRole('dialog');
  await expect(popover).toBeVisible();
  await userEvent.click(screen.getByRole('button', { name: 'Close popover' }));
  await waitFor(async () => expect(popover).toHaveAttribute('data-closed', ''));
  await waitFor(async () => expect(trigger).toHaveFocus(), { timeout: 5000 });
});

Default.test('escape restores focus', async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole('button', { name: 'Open popover' });
  await userEvent.click(trigger);
  const popover = await screen.findByRole('dialog');
  await expect(popover).toBeVisible();
  await userEvent.keyboard('[Escape]');
  await waitFor(async () => expect(popover).toHaveAttribute('data-closed', ''));
  await waitFor(async () => expect(trigger).toHaveFocus(), { timeout: 5000 });
});

Default.test('arrow stays outside the popup', async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole('button', { name: 'Open popover' });
  await userEvent.click(trigger);
  await expectArrowPlacement(await screen.findByRole('dialog'), 'bottom', trigger);
});

const ArrowExample = ({ side }: { side: 'top' | 'right' | 'bottom' | 'left' }) => (
  <div className='flex min-h-80 items-center justify-center'>
    <Popover>
      <PopoverTrigger asChild>
        <Button>Open {side} popover</Button>
      </PopoverTrigger>
      <PopoverContent side={side} className='w-40'>
        Popover with an arrow pointing toward its trigger.
        <PopoverArrow />
      </PopoverContent>
    </Popover>
  </div>
);
export const ArrowTop = meta.story({ render: () => <ArrowExample side='top' /> });
export const ArrowRight = meta.story({ render: () => <ArrowExample side='right' /> });
export const ArrowBottom = meta.story({ render: () => <ArrowExample side='bottom' /> });
export const ArrowLeft = meta.story({ render: () => <ArrowExample side='left' /> });
const expectArrowPlacement = async (popup: HTMLElement, side: 'top' | 'right' | 'bottom' | 'left', trigger: HTMLElement) => {
  const arrow = popup.querySelector<HTMLElement>('[data-slot=popover-arrow]');
  await expect(arrow).not.toBeNull();
  if (!arrow) throw new Error('Popover arrow is missing');
  await waitFor(async () => {
    await expect(arrow).toHaveAttribute('data-side', side);
    await expect(popup).toBeVisible();
    await expect(getComputedStyle(popup).overflow).toBe('visible');
    const popupBounds = popup.getBoundingClientRect();
    const bounds = arrow.getBoundingClientRect();
    await expect(bounds.width).toBeGreaterThan(0);
    const triggerBounds = trigger.getBoundingClientRect();
    const gap =
      side === 'bottom'
        ? bounds.top - triggerBounds.bottom
        : side === 'top'
          ? triggerBounds.top - bounds.bottom
          : side === 'right'
            ? bounds.left - triggerBounds.right
            : triggerBounds.left - bounds.right;
    await expect(gap).toBeCloseTo(4, 0);
    if (side === 'bottom') {
      await expect(bounds.top).toBeLessThan(popupBounds.top);
      await expect(Math.abs(bounds.bottom - popupBounds.top)).toBeLessThanOrEqual(1);
    } else if (side === 'top') {
      await expect(bounds.bottom).toBeGreaterThan(popupBounds.bottom);
      await expect(Math.abs(bounds.top - popupBounds.bottom)).toBeLessThanOrEqual(1);
    } else if (side === 'right') {
      await expect(bounds.left).toBeLessThan(popupBounds.left);
      await expect(Math.abs(bounds.right - popupBounds.left)).toBeLessThanOrEqual(1);
    } else {
      await expect(bounds.right).toBeGreaterThan(popupBounds.right);
      await expect(Math.abs(bounds.left - popupBounds.right)).toBeLessThanOrEqual(1);
    }
  });
};

ArrowTop.test('arrow points toward the trigger outside the popup', async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole('button', { name: 'Open top popover' });
  await userEvent.click(trigger);
  await expectArrowPlacement(await screen.findByRole('dialog'), 'top', trigger);
});

ArrowRight.test('arrow points toward the trigger outside the popup', async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole('button', { name: 'Open right popover' });
  await userEvent.click(trigger);
  await expectArrowPlacement(await screen.findByRole('dialog'), 'right', trigger);
});

ArrowBottom.test('arrow points toward the trigger outside the popup', async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole('button', { name: 'Open bottom popover' });
  await userEvent.click(trigger);
  await expectArrowPlacement(await screen.findByRole('dialog'), 'bottom', trigger);
});

ArrowLeft.test('arrow points toward the trigger outside the popup', async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole('button', { name: 'Open left popover' });
  await userEvent.click(trigger);
  await expectArrowPlacement(await screen.findByRole('dialog'), 'left', trigger);
});

export const ScrollableWithArrow = meta.story({
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button>Open scrollable popover</Button>
      </PopoverTrigger>
      <PopoverContent className='flex max-h-48 w-64 flex-col'>
        <div className='min-h-0 overflow-auto' role='region' aria-label='Scrollable details' tabIndex={0}>
          {Array.from({ length: 30 }, (_, index) => (
            <p key={index}>Detail {index + 1}</p>
          ))}
        </div>
        <PopoverArrow />
      </PopoverContent>
    </Popover>
  )
});

ScrollableWithArrow.test('inner content scrolls without clipping the arrow', async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole('button', { name: 'Open scrollable popover' });
  await userEvent.click(trigger);
  const popup = await screen.findByRole('dialog');
  const body = screen.getByRole('region', { name: 'Scrollable details' });
  await waitFor(async () => expect(body.scrollHeight).toBeGreaterThan(body.clientHeight));
  await expect(popup.getBoundingClientRect().height).toBeLessThanOrEqual(192);
  body.scrollTop = body.scrollHeight;
  await expect(body.scrollTop).toBeGreaterThan(0);
  const last = body.lastElementChild;
  if (!last) throw new Error('Popover details are missing');
  await expect(last.getBoundingClientRect().bottom).toBeLessThanOrEqual(body.getBoundingClientRect().bottom + 1);
  await expectArrowPlacement(popup, 'bottom', trigger);
});
