import { cn } from '@/utils/class-name';
import { Toggle } from '@base-ui/react/toggle';
import { createContext, use, useState, type ComponentProps, type ReactElement, type ReactNode } from 'react';
import { toggleGroup, type ToggleGroupVariants } from './toggleGroup.css';

type ToggleGroupContextValue = {
  value: string[];
  multiple: boolean;
  disabled?: boolean;
  change: (itemValue: string, pressed: boolean) => void;
};
const ToggleGroupContext = createContext<ToggleGroupContextValue | null>(null);

type ToggleGroupProps = Omit<ComponentProps<'div'>, 'onChange'> &
  ToggleGroupVariants & {
    type: 'single' | 'multiple';
    value?: string | string[];
    defaultValue?: string | string[];
    onValueChange?: (value: string | string[]) => void;
    disabled?: boolean;
    loop?: boolean;
    orientation?: 'horizontal' | 'vertical';
    rovingFocus?: boolean;
  };

/** ToggleGroup, composed from Base UI Toggle buttons. */
const ToggleGroup = ({
  className,
  gap,
  type,
  value: controlledValue,
  defaultValue,
  onValueChange,
  disabled,
  orientation = 'horizontal',
  children,
  ...props
}: ToggleGroupProps) => {
  const multiple = type === 'multiple';
  const [uncontrolledValue, setUncontrolledValue] = useState<string[]>(() =>
    defaultValue === undefined ? [] : Array.isArray(defaultValue) ? defaultValue : [defaultValue]
  );
  const value = controlledValue === undefined ? uncontrolledValue : Array.isArray(controlledValue) ? controlledValue : [controlledValue];
  const change = (itemValue: string, pressed: boolean) => {
    const next = multiple
      ? pressed ? [...new Set([...value, itemValue])] : value.filter(current => current !== itemValue)
      : pressed ? [itemValue] : [];
    if (controlledValue === undefined) setUncontrolledValue(next);
    onValueChange?.(multiple ? next : next[0] ?? '');
  };
  return (
    <ToggleGroupContext value={{ value, multiple, disabled, change }}>
      <div
        role='group'
        aria-orientation={orientation}
        data-orientation={orientation}
        className={cn(toggleGroup({ gap }), className, 'ui-toggle-group')}
        {...props}
      >
        {children}
      </div>
    </ToggleGroupContext>
  );
};
ToggleGroup.displayName = 'ToggleGroup';

type ToggleGroupItemProps = ComponentProps<typeof Toggle> & { asChild?: boolean; children?: ReactNode };
const ToggleGroupItem = ({ className, asChild, children, value, disabled, ...props }: ToggleGroupItemProps) => {
  const context = use(ToggleGroupContext);
  if (!context) throw new Error('ToggleGroupItem must be rendered inside ToggleGroup');
  const itemValue = String(value ?? '');
  return (
    <Toggle
      render={asChild ? (children as ReactElement) : undefined}
      value={itemValue}
      pressed={context.value.includes(itemValue)}
      disabled={context.disabled || disabled}
      onPressedChange={pressed => context.change(itemValue, pressed)}
      className={cn(className, 'ui-toggle-group-item')}
      {...props}
    >
      {asChild ? undefined : children}
    </Toggle>
  );
};
ToggleGroupItem.displayName = 'ToggleGroupItem';

export { ToggleGroup, ToggleGroupItem };
