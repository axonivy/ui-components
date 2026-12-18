import preview from '../../../storybook/preview';
import { expect, screen, waitFor } from 'storybook/test';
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
          <Button variant={'outline'}>Hover</Button>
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
      <Button variant={'outline'}>Hover</Button>
    </BasicTooltip>
  )
});

Basic_Tooltip.test('shows content on hover', { args: { delayDuration: 0 } }, async ({ canvas, userEvent }) => {
  const trigger = canvas.getByRole('button', { name: 'Hover' });
  await userEvent.hover(trigger);
  await expect(await screen.findByRole('tooltip')).toHaveTextContent('Add to library');
  await userEvent.unhover(trigger);
  await waitFor(async () => {
    await expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });
});
