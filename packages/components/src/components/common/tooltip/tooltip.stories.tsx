import preview from '../../../storybook/preview';
import { expect, screen, waitFor } from 'storybook/test';
import { IvyIcons } from '@axonivy/ui-icons';
import { Button } from '@/components/common/button/button';
import { BasicTooltip, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './tooltip';

const meta = preview.meta({
  title: 'Common/Tooltip',
  component: Tooltip,
  args: {
    delayDuration: 700
  }
});

export const Default = meta.story({
  render: ({ delayDuration }) => (
    <TooltipProvider>
      <Tooltip delayDuration={delayDuration}>
        <TooltipTrigger asChild>
          <Button variant={'outline'}>Add to library</Button>
        </TooltipTrigger>
        <TooltipContent>
          <span>Add to library</span>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
});

export const Basic_Tooltip = meta.story({
  render: ({ delayDuration }) => (
    <BasicTooltip content='Add to library' delayDuration={delayDuration}>
      <Button variant={'outline'}>Add to library</Button>
    </BasicTooltip>
  )
});

Basic_Tooltip.test(
  'shows a visual hint on hover without duplicating the accessible name',
  { args: { delayDuration: 0 } },
  async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole('button', { name: 'Add to library' });
    await expect(trigger).toHaveAccessibleName('Add to library');
    await userEvent.hover(trigger);
    const hint = await screen.findByText('Add to library', { selector: '.ui-tooltip-content' });
    await waitFor(async () => expect(hint).toBeVisible());
    await expect(hint).not.toHaveAttribute('role');
    await expect(trigger).not.toHaveAttribute('aria-describedby');
    await userEvent.unhover(trigger);
    await waitFor(async () => expect(hint).not.toBeInTheDocument());
  }
);

Default.test('keyboard focus and escape', async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole('button', { name: 'Add to library' });
  await userEvent.tab();
  const hint = await screen.findByText('Add to library', { selector: '.ui-tooltip-content span' });
  await waitFor(async () => expect(hint).toBeVisible());
  await expect(trigger).toHaveFocus();
  await expect(trigger).not.toHaveAttribute('aria-describedby');
  await userEvent.keyboard('[Escape]');
  await waitFor(async () => expect(hint).not.toBeInTheDocument());
  await expect(trigger).toHaveFocus();
});

export const IconOnly = meta.story({
  render: ({ delayDuration }) => (
    <BasicTooltip content='Add to library' delayDuration={delayDuration}>
      <Button icon={IvyIcons.Plus} aria-label='Add to library' />
    </BasicTooltip>
  )
});

IconOnly.test('icon-only trigger is named before the hint opens', async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole('button', { name: 'Add to library' });
  await expect(trigger).toHaveAccessibleName('Add to library');
  await expect(screen.queryByText('Add to library')).not.toBeInTheDocument();
  await userEvent.tab();
  await waitFor(async () => expect(screen.getByText('Add to library')).toBeVisible());
  await expect(trigger).toHaveAccessibleName('Add to library');
  await expect(trigger).not.toHaveAttribute('aria-describedby');
});
