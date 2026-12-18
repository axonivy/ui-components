import { useField } from '@/components/common/field/field';
import { IvyIcon } from '@/components/common/icon/icon';
import { useReadonly } from '@/context/useReadonly';
import { cn } from '@/utils/class-name';
import { IvyIcons } from '@axonivy/ui-icons';
import { Select as SelectPrimitive } from '@base-ui/react/select';
import { useMemo, type ReactElement, type ComponentProps } from 'react';
import {
  basicSelectItemLabel,
  content,
  item,
  itemIcon,
  label,
  scrollButton,
  seperator,
  trigger,
  triggerIcon,
  viewport
} from './select.css';

/**
 * Select, based on {@link https://base-ui.com/react/components/select | Base UI Select}
 * Also see {@link BasicSelect}
 */
type SelectProps = Omit<SelectPrimitive.Root.Props<string>, 'onValueChange'> & { onValueChange?: (value: string) => void };

const Select = ({ disabled, onValueChange, ...props }: SelectProps) => {
  const readonly = useReadonly();
  return <SelectPrimitive.Root disabled={readonly || disabled} onValueChange={value => onValueChange?.(value ?? '')} {...props} />;
};
Select.displayName = 'Root';

const SelectGroup = SelectPrimitive.Group;

const SelectValue = SelectPrimitive.Value;

const SelectTrigger = ({
  className,
  children,
  onKeyDown,
  ...props
}: Omit<ComponentProps<typeof SelectPrimitive.Trigger>, 'className'> & { className?: string }) => {
  const { inputProps } = useField();
  return (
    <SelectPrimitive.Trigger
      className={cn(trigger, className, 'ui-select-trigger')}
      {...inputProps}
      {...props}
      onKeyDown={event => {
        onKeyDown?.(event);
        if (event.defaultPrevented) event.preventBaseUIHandler();
      }}
    >
      {children}
      <SelectPrimitive.Icon render={<IvyIcon icon={IvyIcons.Chevron} rotate={90} className={triggerIcon} />}>{null}</SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  );
};
SelectTrigger.displayName = 'Trigger';

const SelectScrollUpButton = ({
  className,
  ...props
}: Omit<ComponentProps<typeof SelectPrimitive.ScrollUpArrow>, 'className'> & { className?: string }) => (
  <SelectPrimitive.ScrollUpArrow className={cn(scrollButton, className)} {...props}>
    <IvyIcon icon={IvyIcons.Chevron} rotate={270} />
  </SelectPrimitive.ScrollUpArrow>
);
SelectScrollUpButton.displayName = 'ScrollUpArrow';

const SelectScrollDownButton = ({
  className,
  ...props
}: Omit<ComponentProps<typeof SelectPrimitive.ScrollDownArrow>, 'className'> & { className?: string }) => (
  <SelectPrimitive.ScrollDownArrow className={cn(scrollButton, className)} {...props}>
    <IvyIcon icon={IvyIcons.Chevron} rotate={90} />
  </SelectPrimitive.ScrollDownArrow>
);
SelectScrollDownButton.displayName = 'ScrollDownArrow';

const SelectContent = ({
  className,
  children,
  position = 'popper',
  sideOffset = 4,
  side,
  align,
  alignOffset,
  collisionPadding,
  container,
  ...props
}: Omit<SelectPrimitive.Popup.Props, 'className'> & { className?: string; position?: 'popper' | 'item-aligned' } & Pick<
    SelectPrimitive.Positioner.Props,
    'side' | 'align' | 'alignOffset' | 'sideOffset' | 'collisionPadding'
  > &
  Pick<SelectPrimitive.Portal.Props, 'container'>) => (
  <SelectPrimitive.Portal container={container}>
    <SelectPrimitive.Positioner
      className='z-50'
      alignItemWithTrigger={position === 'item-aligned'}
      sideOffset={sideOffset}
      side={side}
      align={align}
      alignOffset={alignOffset}
      collisionPadding={collisionPadding}
    >
      <SelectPrimitive.Popup className={cn(content, className, 'ui-select-content')} {...props}>
        <SelectScrollUpButton />
        <SelectPrimitive.List className={viewport}>{children}</SelectPrimitive.List>
        <SelectScrollDownButton />
      </SelectPrimitive.Popup>
    </SelectPrimitive.Positioner>
  </SelectPrimitive.Portal>
);
SelectContent.displayName = 'SelectContent';

const SelectLabel = ({
  className,
  ...props
}: Omit<ComponentProps<typeof SelectPrimitive.GroupLabel>, 'className'> & { className?: string }) => (
  <SelectPrimitive.GroupLabel className={cn(label, className, 'ui-select-label')} {...props} />
);
SelectLabel.displayName = 'GroupLabel';

const SelectItem = ({
  className,
  children,
  asChild,
  ...props
}: Omit<ComponentProps<typeof SelectPrimitive.Item>, 'className'> & { className?: string; asChild?: boolean }) => (
  <SelectPrimitive.Item
    className={cn(item, className, 'ui-select-item')}
    label={typeof children === 'string' ? children : undefined}
    {...props}
  >
    <SelectPrimitive.ItemIndicator className={itemIcon}>
      <IvyIcon icon={IvyIcons.Check} />
    </SelectPrimitive.ItemIndicator>
    <SelectPrimitive.ItemText render={asChild ? (children as ReactElement) : undefined}>
      {asChild ? undefined : children}
    </SelectPrimitive.ItemText>
  </SelectPrimitive.Item>
);
SelectItem.displayName = 'Item';

const SelectSeparator = ({
  className,
  ...props
}: Omit<ComponentProps<typeof SelectPrimitive.Separator>, 'className'> & { className?: string }) => (
  <SelectPrimitive.Separator className={cn(seperator, className, 'ui-select-separator')} {...props} />
);
SelectSeparator.displayName = 'Separator';

export type BasicSelectProps = Omit<SelectProps, 'items'> &
  Pick<SelectPrimitive.Value.Props, 'placeholder' | 'tabIndex' | 'onKeyDown'> & {
    items: ReadonlyArray<{ value: string; label: string; info?: string }>;
    emptyItem?: boolean;
    className?: string;
    menuWidth?: string;
  };

const BasicSelect = ({
  items,
  emptyItem,
  className,
  placeholder,
  value,
  onValueChange,
  defaultValue,
  onKeyDown,
  menuWidth,
  ...props
}: BasicSelectProps) => {
  const unknownValue = useMemo(() => {
    if (defaultValue && items.find(item => item.value === defaultValue) === undefined) {
      return defaultValue;
    }
    if (value && items.find(item => item.value === value) === undefined) {
      return value;
    }
    return undefined;
  }, [defaultValue, items, value]);
  const onInternalValueChange = (value: string) => {
    if (value === ' ') {
      value = '';
    }
    if (onValueChange) {
      onValueChange(value);
    }
  };

  return (
    <Select
      items={items}
      value={value === '' ? null : value}
      onValueChange={onInternalValueChange}
      defaultValue={defaultValue === '' ? null : defaultValue}
      {...props}
    >
      <SelectTrigger className={className} onKeyDown={onKeyDown}>
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent style={{ width: menuWidth }}>
        <SelectGroup>
          {emptyItem && value && <SelectItem value=' '></SelectItem>}
          {unknownValue && <SelectItem value={unknownValue}>{unknownValue}</SelectItem>}
          {items.map(item => (
            <SelectItem key={item.value} value={item.value} asChild>
              <span className={basicSelectItemLabel} title={item.info ?? item.label}>
                {item.label}
              </span>
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
};
BasicSelect.displayName = 'BasicSelect';

export {
  BasicSelect,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue
};
