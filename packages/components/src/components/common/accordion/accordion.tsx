import { useSticky, type UseStickyProps } from '@/components/common/accordion/useSticky';
import { ButtonGroup, type ButtonGroupProps } from '@/components/common/button/button';
import { Flex } from '@/components/common/flex/flex';
import { IvyIcon } from '@/components/common/icon/icon';
import { StateDot, type StateDotProps } from '@/components/common/state/state';
import { cn } from '@/utils/class-name';
import { IvyIcons } from '@axonivy/ui-icons';
import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion';
import { useState, type ComponentProps, type ReactNode } from 'react';

/** Accordion, built with Base UI. */
type AccordionProps = Omit<ComponentProps<typeof AccordionPrimitive.Root>, 'value' | 'defaultValue' | 'onValueChange' | 'multiple'> & {
  type: 'single' | 'multiple';
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  collapsible?: boolean;
};

function Accordion({ className, type, value, defaultValue, onValueChange, collapsible = false, ...props }: AccordionProps) {
  const multi = type === 'multiple';
  const [uncontrolledValue, setUncontrolledValue] = useState<string[]>(() =>
    defaultValue === undefined ? [] : Array.isArray(defaultValue) ? defaultValue : [defaultValue]
  );
  const selectedValue = value === undefined ? uncontrolledValue : Array.isArray(value) ? value : [value];
  const handleValueChange = (next: string[]) => {
    if (!multi && !collapsible && next.length === 0) return;
    if (value === undefined) setUncontrolledValue(next);
    onValueChange?.(multi ? next : next[0] ?? '');
  };
  return (
    <AccordionPrimitive.Root
      data-slot='accordion'
      className={cn('flex flex-col', className, 'ui-accordion')}
      multiple={multi}
      value={selectedValue}
      onValueChange={handleValueChange}
      {...props}
    />
  );
}

function AccordionItem({ className, ...props }: ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <AccordionPrimitive.Item
      data-slot='accordion-item'
      className={cn('group border border-transparent border-b-border-basic data-open:border-n400', className, 'ui-accordion-item')}
      {...props}
    />
  );
}

export type AccordionControlProps = { className: string };

type AccordionTriggerProps = ComponentProps<typeof AccordionPrimitive.Trigger> & {
  state?: ReactNode;
  control?: (props: AccordionControlProps) => ReactNode;
  headerClassName?: string;
};

function AccordionTrigger({ state, control, headerClassName, className, children, ...props }: AccordionTriggerProps) {
  return (
    <AccordionPrimitive.Header
      className={cn(
        'ui-accordion-header m-0 flex items-center gap-1 bg-background select-none data-panel-open:border-b-0',
        headerClassName,
        'ui-accordion-header'
      )}
    >
      <AccordionPrimitive.Trigger
        data-slot='accordion-trigger'
        className={cn(
          'ui-accordion-trigger flex h-full flex-1 cursor-pointer items-center gap-1 px-3 py-2 text-sm font-normal focus-visible:outline-2 data-panel-open:font-semibold data-panel-open:text-p300',
          className,
          'ui-accordion-trigger'
        )}
        {...props}
      >
        <Flex alignItems='center' gap={2}>
          {children}
          {state}
        </Flex>
      </AccordionPrimitive.Trigger>
      {control && control({ className: 'group-not-has-data-[panel-open]:hidden' })}
      <AccordionPrimitive.Trigger render={<IvyIcon
          data-slot='accordion-trigger-icon'
          icon={IvyIcons.Chevron}
          className='cursor-pointer px-3 text-base! data-panel-open:rotate-90'
        />} />
    </AccordionPrimitive.Header>
  );
}

function AccordionState({ className, ...props }: ComponentProps<typeof StateDot>) {
  return <StateDot data-slot='accordion-state' className={cn('group-has-data-panel-open:hidden', className)} {...props} />;
}

type AccordionContentProps = ComponentProps<typeof AccordionPrimitive.Panel>;

function AccordionContent({ className, children, ...props }: AccordionContentProps) {
  return (
    <AccordionPrimitive.Panel
      data-slot='accordion-content'
      className={cn(
        'ui-accordion-content overflow-hidden transition-all data-closed:motion-safe:animate-accordion-up data-open:motion-safe:animate-accordion-down',
        className,
        'ui-accordion-content'
      )}
      {...props}
    >
      <div className='px-2 py-3'>{children}</div>
    </AccordionPrimitive.Panel>
  );
}

export type BasicAccordionItemProps = AccordionContentProps &
  Partial<Pick<ButtonGroupProps, 'controls'>> & {
    label: string;
    state?: StateDotProps;
    stickyOptions?: UseStickyProps;
  };

function BasicAccordionItem({ label, state, controls, stickyOptions, ...props }: BasicAccordionItemProps) {
  const { ref, isSticky } = useSticky(stickyOptions);
  return (
    <AccordionItem value={label} data-sticky={isSticky ? 'true' : undefined}>
      <AccordionTrigger
        ref={ref}
        control={props => controls && <ButtonGroup controls={controls} {...props} />}
        state={<AccordionState {...state} />}
        headerClassName={cn(isSticky && 'sticky -top-px z-2 shadow-sm')}
      >
        {label}
      </AccordionTrigger>
      <AccordionContent {...props} />
    </AccordionItem>
  );
}

export { Accordion, AccordionContent, AccordionItem, AccordionState, AccordionTrigger, BasicAccordionItem };
