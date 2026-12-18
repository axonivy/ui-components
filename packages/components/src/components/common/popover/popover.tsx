import { Button } from '@/components/common/button/button';
import { cn } from '@/utils/class-name';
import { IvyIcons } from '@axonivy/ui-icons';
import { Popover as PopoverPrimitive } from '@base-ui/react/popover';
import { useRender } from '@base-ui/react/use-render';
import { createContext, use, useState, type ComponentProps, type ReactElement, type RefCallback } from 'react';

const AnchorContext = createContext<{ element: HTMLDivElement | null; setElement: RefCallback<HTMLDivElement> } | undefined>(undefined);

/** Popover, based on {@link https://base-ui.com/react/components/popover | Base UI Popover}. */
function Popover(props: PopoverPrimitive.Root.Props) {
  const [element, setElement] = useState<HTMLDivElement | null>(null);
  return (
    <AnchorContext value={{ element, setElement }}>
      <PopoverPrimitive.Root {...props} />
    </AnchorContext>
  );
}

function PopoverTrigger({ asChild, children, ...props }: PopoverPrimitive.Trigger.Props & { asChild?: boolean }) {
  return (
    <PopoverPrimitive.Trigger render={asChild ? (children as ReactElement) : undefined} {...props}>
      {asChild ? undefined : children}
    </PopoverPrimitive.Trigger>
  );
}

function PopoverAnchor({ asChild, children, ref, ...props }: ComponentProps<'div'> & { asChild?: boolean }) {
  const context = use(AnchorContext);
  return useRender({
    render: asChild ? (children as ReactElement) : undefined,
    ref: [context?.setElement ?? null, ref ?? null],
    props: { ...props, children: asChild ? undefined : children }
  });
}

type PopoverContentProps = Omit<PopoverPrimitive.Popup.Props, 'className'> & { className?: string } & Pick<
    PopoverPrimitive.Positioner.Props,
    'anchor' | 'side' | 'align' | 'sideOffset' | 'alignOffset' | 'collisionPadding' | 'collisionBoundary'
  > &
  Pick<PopoverPrimitive.Portal.Props, 'container'>;

/** When using an arrow, put long content in a bounded inner scroll area so the arrow is not clipped. */
function PopoverContent({
  className,
  align = 'center',
  sideOffset = 9,
  side,
  alignOffset,
  collisionPadding,
  collisionBoundary,
  anchor,
  container,
  ...props
}: PopoverContentProps) {
  const context = use(AnchorContext);
  return (
    <PopoverPrimitive.Portal container={container}>
      <PopoverPrimitive.Positioner
        className='z-50'
        anchor={anchor ?? context?.element ?? undefined}
        align={align}
        side={side}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        collisionPadding={collisionPadding}
        collisionBoundary={collisionBoundary}
      >
        <PopoverPrimitive.Popup
          data-slot='popover-content'
          className={cn(
            'max-h-(--available-height) max-w-(--available-width) overflow-auto rounded-sm border border-n100 bg-background p-2 text-body shadow-lg has-data-[slot=popover-arrow]:overflow-visible data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 motion-safe:animate-in',
            className,
            'ui-popover-content'
          )}
          {...props}
        />
      </PopoverPrimitive.Positioner>
    </PopoverPrimitive.Portal>
  );
}

function PopoverClose({
  className,
  asChild,
  children,
  ...props
}: Omit<PopoverPrimitive.Close.Props, 'className'> & { className?: string; asChild?: boolean }) {
  return (
    <PopoverPrimitive.Close
      aria-label='Close popover'
      className={cn('absolute top-2 right-2 rounded-sm', className, 'ui-popover-close')}
      render={asChild ? (children as ReactElement) : <Button icon={IvyIcons.Close} size='small' />}
      {...props}
    >
      {asChild ? undefined : children}
    </PopoverPrimitive.Close>
  );
}

function PopoverArrow({ className, ...props }: Omit<PopoverPrimitive.Arrow.Props, 'className'> & { className?: string }) {
  return (
    <PopoverPrimitive.Arrow
      data-slot='popover-arrow'
      className={cn(
        'h-1.25 w-2.5 fill-n100 data-[side=bottom]:-top-1.25 data-[side=left]:right-[-7.5px] data-[side=left]:rotate-90 data-[side=right]:left-[-7.5px] data-[side=right]:-rotate-90 data-[side=top]:-bottom-1.25 data-[side=top]:rotate-180',
        className
      )}
      {...props}
    >
      <svg className='block' width='10' height='5' viewBox='0 0 10 5' aria-hidden='true'>
        <path d='M0 5 5 0 10 5Z' />
      </svg>
    </PopoverPrimitive.Arrow>
  );
}

export { Popover, PopoverAnchor, PopoverArrow, PopoverClose, PopoverContent, PopoverTrigger };
