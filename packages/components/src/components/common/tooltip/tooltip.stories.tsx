import preview from '../../../storybook/preview';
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
