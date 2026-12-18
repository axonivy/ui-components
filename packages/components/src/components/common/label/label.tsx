

import { useField } from '@/components/common/field/field';
import { cn } from '@/utils/class-name';
import type { ComponentProps } from 'react';

const Label = ({ className, ...props }: ComponentProps<'label'>) => {
  const { labelProps } = useField();
  return <label className={cn(className, 'ui-label')} {...labelProps} {...props} />;
};
Label.displayName = 'Label';

export { Label };
