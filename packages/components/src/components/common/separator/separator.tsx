import { cn } from '@/utils/class-name';
import { Separator as SeparatorPrimitive } from '@base-ui/react/separator';
import type { ComponentProps } from 'react';

/** Separator, built with Base UI. */
type SeparatorProps = Omit<ComponentProps<typeof SeparatorPrimitive>, 'role' | 'aria-hidden'> & {
  decorative?: boolean;
};

function Separator({ className, orientation = 'horizontal', decorative = true, ...props }: SeparatorProps) {
  return (
    <SeparatorPrimitive
      data-slot='separator'
      orientation={orientation}
      role={decorative ? 'presentation' : 'separator'}
      aria-hidden={decorative ? true : undefined}
      className={cn(
        'bg-n200 data-[orientation=horizontal]:my-4 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:mx-4 data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px',
        className,
        'ui-separator'
      )}
      {...props}
    />
  );
}

export { Separator };
