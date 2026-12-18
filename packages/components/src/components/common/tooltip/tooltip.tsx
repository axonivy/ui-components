import { cn } from '@/utils/class-name';
import { Tooltip as TooltipPrimitive } from '@base-ui/react/tooltip';
import { createContext, use, type ReactElement, type ReactNode } from 'react';
import { tooltipContent } from './tooltip.css';

const TooltipDelayContext = createContext<number | undefined>(undefined);

function TooltipProvider({
  delayDuration = 700,
  skipDelayDuration,
  ...props
}: TooltipPrimitive.Provider.Props & { delayDuration?: number; skipDelayDuration?: number }) {
  return <TooltipPrimitive.Provider delay={delayDuration} timeout={skipDelayDuration} {...props} />;
}

/**
 * Supplementary visual hint, based on {@link https://base-ui.com/react/components/tooltip | Base UI Tooltip}.
 * Give the trigger its own accessible name; expose important descriptions inline or in a Popover.
 */
function Tooltip({
  delayDuration,
  disableHoverableContent,
  children,
  ...props
}: TooltipPrimitive.Root.Props & { delayDuration?: number; disableHoverableContent?: boolean }) {
  return (
    <TooltipDelayContext value={delayDuration}>
      <TooltipPrimitive.Root disableHoverablePopup={disableHoverableContent} {...props}>
        {children}
      </TooltipPrimitive.Root>
    </TooltipDelayContext>
  );
}

function TooltipTrigger({ asChild, children, ...props }: TooltipPrimitive.Trigger.Props & { asChild?: boolean }) {
  const delay = use(TooltipDelayContext);
  return (
    <TooltipPrimitive.Trigger delay={delay} render={asChild ? (children as ReactElement) : undefined} {...props}>
      {asChild ? undefined : children}
    </TooltipPrimitive.Trigger>
  );
}

type TooltipContentProps = Omit<TooltipPrimitive.Popup.Props, 'className'> & { className?: string } & Pick<
    TooltipPrimitive.Positioner.Props,
    'side' | 'sideOffset' | 'align' | 'alignOffset' | 'collisionPadding'
  > &
  Pick<TooltipPrimitive.Portal.Props, 'container'>;

function TooltipContent({
  className,
  sideOffset = 4,
  side = 'top',
  align,
  alignOffset,
  collisionPadding,
  container,
  ...props
}: TooltipContentProps) {
  return (
    <TooltipPrimitive.Portal container={container}>
      <TooltipPrimitive.Positioner
        className='z-50'
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        collisionPadding={collisionPadding}
      >
        <TooltipPrimitive.Popup className={cn(tooltipContent, className, 'ui-tooltip-content')} {...props} />
      </TooltipPrimitive.Positioner>
    </TooltipPrimitive.Portal>
  );
}

type BasicTooltipProps = { content: ReactNode; children: ReactNode; delayDuration?: number } & TooltipContentProps;

function BasicTooltip({ children, content, delayDuration, ...contentProps }: BasicTooltipProps) {
  return (
    <TooltipProvider>
      <Tooltip delayDuration={delayDuration}>
        <TooltipTrigger asChild>{children}</TooltipTrigger>
        <TooltipContent {...contentProps}>{content}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

export { BasicTooltip, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };
