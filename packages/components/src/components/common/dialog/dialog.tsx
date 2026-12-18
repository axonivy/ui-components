import { Button } from '@/components/common/button/button';
import { Flex } from '@/components/common/flex/flex';
import { cn } from '@/utils/class-name';
import { IvyIcons } from '@axonivy/ui-icons';
import { Dialog as DialogPrimitive } from '@base-ui/react/dialog';
import type { ComponentProps, ReactElement, ReactNode } from 'react';
import { basicContent, basicContentContainer, content, contentClose, description, footer, header, overlay, title } from './dialog.css';

/**
 * Dialog, based on {@link https://base-ui.com/react/components/dialog | Base UI Dialog}
 */
const Dialog = (props: ComponentProps<typeof DialogPrimitive.Root>) => <DialogPrimitive.Root {...props} />;
Dialog.displayName = 'Root';

const DialogTrigger = ({ asChild, children, ...props }: ComponentProps<typeof DialogPrimitive.Trigger> & { asChild?: boolean }) => (
  <DialogPrimitive.Trigger render={asChild ? (children as ReactElement) : undefined} {...props}>
    {asChild ? undefined : children}
  </DialogPrimitive.Trigger>
);

const DialogPortal = DialogPrimitive.Portal;

const DialogClose = ({ asChild, children, ...props }: ComponentProps<typeof DialogPrimitive.Close> & { asChild?: boolean }) => (
  <DialogPrimitive.Close render={asChild ? (children as ReactElement) : undefined} {...props}>
    {asChild ? undefined : children}
  </DialogPrimitive.Close>
);

const DialogOverlay = ({
  className,
  ...props
}: Omit<ComponentProps<typeof DialogPrimitive.Backdrop>, 'className'> & { className?: string }) => (
  <DialogPrimitive.Backdrop className={cn(overlay, className, 'ui-dialog-overlay')} {...props} />
);
DialogOverlay.displayName = 'Backdrop';

const DialogContent = ({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof DialogPrimitive.Popup>, 'className'> & { className?: string }) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Popup className={cn(content, className, 'ui-dialog-content')} {...props}>
      {children}
      <DialogClose asChild>
        <Button aria-label='Close dialog' icon={IvyIcons.Close} className={contentClose} />
      </DialogClose>
    </DialogPrimitive.Popup>
  </DialogPortal>
);
DialogContent.displayName = 'Popup';

const DialogHeader = ({ className, ...props }: ComponentProps<typeof Flex>) => (
  <Flex direction='column' gap={2} className={cn(header, className, 'ui-dialog-header')} {...props} />
);
DialogHeader.displayName = 'DialogHeader';

const DialogFooter = ({ className, ...props }: ComponentProps<typeof Flex>) => (
  <Flex direction='row' justifyContent='flex-end' gap={2} className={cn(footer, className, 'ui-dialog-footer')} {...props} />
);
DialogFooter.displayName = 'DialogFooter';

const DialogTitle = ({ className, ...props }: Omit<ComponentProps<typeof DialogPrimitive.Title>, 'className'> & { className?: string }) => (
  <DialogPrimitive.Title className={cn(title, className, 'ui-dialog-title')} {...props} />
);
DialogTitle.displayName = 'Title';

const DialogDescription = ({
  className,
  ...props
}: Omit<ComponentProps<typeof DialogPrimitive.Description>, 'className'> & { className?: string }) => (
  <DialogPrimitive.Description className={cn(description, className, 'ui-dialog-description')} {...props} />
);
DialogDescription.displayName = 'Description';

type BasicDialogHeaderProps = {
  title: string;
  description: ReactNode;
};

const BasicDialogHeader = ({ title, description }: BasicDialogHeaderProps) => (
  <DialogHeader>
    <DialogTitle>{title}</DialogTitle>
    <DialogDescription>{description}</DialogDescription>
  </DialogHeader>
);
BasicDialogHeader.displayName = 'BasicDialogHeader';

type BasicDialogFooterProps = {
  cancel: ReactNode;
  submit: ReactNode;
};

const BasicDialogFooter = ({ cancel, submit }: BasicDialogFooterProps) => (
  <DialogFooter>
    <DialogClose asChild>{cancel}</DialogClose>
    <DialogClose asChild>{submit}</DialogClose>
  </DialogFooter>
);
BasicDialogFooter.displayName = 'BasicDialogFooter';

type BasicDialoContentProps = BasicDialogHeaderProps & BasicDialogFooterProps & ComponentProps<typeof Flex>;

const BasicDialogContent = ({ title, description, cancel, submit, ...props }: BasicDialoContentProps) => (
  <Flex direction='column' gap={4} className={basicContentContainer}>
    <BasicDialogHeader title={title} description={description} />
    <Flex direction='column' gap={2} className={basicContent} {...props} />
    <BasicDialogFooter submit={submit} cancel={cancel} />
  </Flex>
);
BasicDialogContent.displayName = 'BasicDialogContent';

export {
  BasicDialogContent,
  BasicDialogFooter,
  BasicDialogHeader,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger
};
