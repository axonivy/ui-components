import { ButtonGroup, type ButtonGroupProps } from '@/components/common/button/button';
import { Flex } from '@/components/common/flex/flex';
import { IvyIcon } from '@/components/common/icon/icon';
import { StateDot, type StateDotProps } from '@/components/common/state/state';
import { cn } from '@/utils/class-name';
import { IvyIcons } from '@axonivy/ui-icons';
import { Collapsible as CollapsiblePrimitive } from '@base-ui/react/collapsible';
import { type ComponentProps, type ReactNode, useState } from 'react';

/** Collapsible, built with Base UI. */
function Collapsible({ className, ...props }: ComponentProps<typeof CollapsiblePrimitive.Root>) {
  return (
    <CollapsiblePrimitive.Root
      data-slot='collapsible'
      className={cn('rounded-sm border border-solid border-n100', className, 'ui-collapsible')}
      {...props}
    />
  );
}

export type CollapsibleControlProps = { className: string };

type CollapsibleTriggerProps = {
  state?: ReactNode;
  control?: (props: CollapsibleControlProps) => ReactNode;
};

function CollapsibleTrigger({
  state,
  control,
  className,
  children,
  ...props
}: ComponentProps<typeof CollapsiblePrimitive.Trigger> & CollapsibleTriggerProps) {
  return (
    <div className={cn('group/collapsible flex items-center gap-2 overflow-hidden')}>
      <CollapsiblePrimitive.Trigger
        data-slot='collapsible-trigger'
        className={cn(
          'peer flex-1 cursor-pointer p-2 focus-visible:outline-2 data-[panel-open]:font-bold data-[panel-open]:text-p300',
          className,
          'ui-collapsible-trigger'
        )}
        {...props}
      >
        <Flex alignItems='center' gap={2}>
          {children}
          {state}
        </Flex>
      </CollapsiblePrimitive.Trigger>
      {control && control({ className: 'group-has-data-[closed]/collapsible:hidden' })}
      <CollapsiblePrimitive.Trigger render={<IvyIcon icon={IvyIcons.Chevron} />} className={cn('cursor-pointer p-2 data-[panel-open]:rotate-90')} />
    </div>
  );
}

const CollapsibleState = ({ className, ...props }: ComponentProps<typeof StateDot>) => (
  <StateDot data-slot='collapsible-state' className={cn('shrink-0 group-has-data-[panel-open]/collapsible:hidden', className)} {...props} />
);
CollapsibleState.displayName = 'CollapsibleState';

type CollapsibleContentProps = ComponentProps<typeof CollapsiblePrimitive.Panel>;

function CollapsibleContent({ className, children, style, ...props }: ComponentProps<typeof CollapsiblePrimitive.Panel>) {
  return (
    <CollapsiblePrimitive.Panel
      data-slot='collapsible-content'
      className={cn(
        'overflow-hidden transition-all data-[closed]:motion-safe:animate-collapsible-up data-[open]:motion-safe:animate-collapsible-down',
        className,
        'ui-collapsible-content'
      )}
      role='region'
      {...props}
    >
      <div className='overflow-auto p-2 pt-0' style={typeof style === 'function' ? undefined : style}>
        {children}
      </div>
    </CollapsiblePrimitive.Panel>
  );
}

export type BasicCollapsibleProps = CollapsibleContentProps &
  Partial<Pick<ButtonGroupProps, 'controls'>> & {
    label: string;
    open?: boolean;
    defaultOpen?: boolean;
    state?: StateDotProps;
  };

const BasicCollapsible = ({ label, defaultOpen, state, controls, ...props }: BasicCollapsibleProps) => {
  const [openState, setOpenState] = useState(defaultOpen !== undefined ? defaultOpen : (state?.messages?.length ?? 0) > 0);
  return (
    <Collapsible open={openState} onOpenChange={setOpenState}>
      <CollapsibleTrigger
        state={<CollapsibleState {...state} />}
        control={props => controls && <ButtonGroup controls={controls} {...props} />}
      >
        {label}
      </CollapsibleTrigger>
      <CollapsibleContent {...props} />
    </Collapsible>
  );
};
BasicCollapsible.displayName = 'BasicCollapsible';

export { BasicCollapsible, Collapsible, CollapsibleContent, CollapsibleState, CollapsibleTrigger };
