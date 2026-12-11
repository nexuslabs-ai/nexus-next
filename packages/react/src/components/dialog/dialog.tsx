'use client';

import * as React from 'react';

import * as DialogPrimitive from '@radix-ui/react-dialog';

import { IconX } from '../../lib/icons';
import { cn } from '../../lib/utils';
import { LookPortalContext } from '../../looks/portal-context';
import { Button } from '../button/button';
import { containsComposedSlot } from '../overlay-layout/overlay-layout';

import type { DialogVisualRecipe } from './dialog.recipe';
import { DialogVisualContext } from './dialog-visual-context';

const DialogCloseContext = React.createContext(false);

/**
 * Root component for the dialog. Holds the open state.
 */
const Dialog = DialogPrimitive.Root;

/**
 * Opens the dialog. Use `asChild` to render your own button.
 */
const DialogTrigger = DialogPrimitive.Trigger;

/**
 * Uses the nearest look destination, or document.body outside an authored scope.
 */
function DialogPortal(
  props: React.ComponentProps<typeof DialogPrimitive.Portal>
) {
  const scopedContainer = React.useContext(LookPortalContext);
  // A scoped, initially open dialog waits for its themed destination, never body.
  if (scopedContainer === null) return null;
  return (
    <DialogPrimitive.Portal
      {...props}
      container={scopedContainer ?? props.container}
    />
  );
}

/**
 * Closes the dialog. Use `asChild` to render your own button.
 */
const DialogClose = DialogPrimitive.Close;

/**
 * DialogOverlayProps
 *
 * Props for the DialogOverlay component.
 */
type DialogOverlayProps = React.ComponentProps<typeof DialogPrimitive.Overlay>;

/**
 * Semi-transparent backdrop behind the dialog.
 */
function DialogOverlay({ className, ...props }: DialogOverlayProps) {
  const visuals = React.useContext(DialogVisualContext);
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn(visuals.parts.overlay, className)}
      {...props}
    />
  );
}

/**
 * DialogContentProps
 *
 * Props for the DialogContent component.
 */
interface DialogContentProps extends Omit<
  React.ComponentProps<typeof DialogPrimitive.Content>,
  'title'
> {
  /**
   * Shows the close button in the header.
   */
  showCloseButton?: boolean;

  /** Maximum panel width selected by the active look. */
  size?: keyof DialogVisualRecipe['sizes'];

  /**
   * Title for a generated header. Ignored when `DialogHeader` is a direct
   * child or inside a Fragment.
   */
  title?: React.ReactNode;

  /**
   * Description for a generated header. Ignored when a `DialogHeader` child is
   * present.
   */
  description?: React.ReactNode;

  /**
   * Content for a generated `DialogBody`, rendered before `children`. Ignored
   * when a `DialogBody` child is present.
   */
  body?: React.ReactNode;
}

/**
 * The dialog panel. Renders in a portal above an overlay.
 */
function DialogContent({
  className,
  children,
  title,
  description,
  body,
  showCloseButton = true,
  size = 'default',
  ...props
}: DialogContentProps) {
  const visuals = React.useContext(DialogVisualContext);
  const showGeneratedHeader =
    !containsComposedSlot(children, DialogHeader) &&
    (title != null || description != null || showCloseButton);
  const showGeneratedBody =
    !containsComposedSlot(children, DialogBody) && body != null;

  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        data-variant="default"
        data-orientation="horizontal"
        data-size={size}
        className={cn(visuals.parts.content, visuals.sizes[size], className)}
        {...props}
      >
        <DialogCloseContext value={showCloseButton}>
          {showGeneratedHeader && (
            <DialogHeader>
              {title != null && <DialogTitle>{title}</DialogTitle>}
              {description != null && (
                <DialogDescription>{description}</DialogDescription>
              )}
            </DialogHeader>
          )}
          {showGeneratedBody && <DialogBody>{body}</DialogBody>}
          {children}
        </DialogCloseContext>
      </DialogPrimitive.Content>
    </DialogPortal>
  );
}

/**
 * DialogHeaderProps
 *
 * Props for the DialogHeader component.
 */
type DialogHeaderProps = React.ComponentProps<'div'> & {
  /** Supporting value before the header close action. */
  meta?: React.ReactNode;
};

/**
 * Holds the dialog title and description. If `DialogContent` also gets a
 * `title`, keep DialogHeader a direct child so only one header renders.
 */
function DialogHeader({
  className,
  children,
  meta,
  ...props
}: DialogHeaderProps) {
  const visuals = React.useContext(DialogVisualContext);
  const showCloseButton = React.useContext(DialogCloseContext);
  return (
    <div
      data-slot="dialog-header"
      data-variant="default"
      className={cn(visuals.parts.header, className)}
      {...props}
    >
      {children}
      {meta != null && (
        <span
          data-slot="dialog-header-meta"
          className={visuals.parts.headerMeta}
        >
          {meta}
        </span>
      )}
      {showCloseButton && (
        <DialogPrimitive.Close asChild>
          <Button
            data-slot="dialog-close-button"
            variant="ghost"
            size="icon-sm"
            aria-label="Close"
            className={visuals.parts.close}
          >
            <IconX aria-hidden="true" className={visuals.parts.closeIcon} />
          </Button>
        </DialogPrimitive.Close>
      )}
    </div>
  );
}

/**
 * DialogBodyProps
 *
 * Props for the DialogBody component.
 */
type DialogBodyProps = React.ComponentProps<'div'>;

/**
 * Holds the dialog's main content. Scrolls when the content overflows.
 */
function DialogBody({ className, ...props }: DialogBodyProps) {
  const visuals = React.useContext(DialogVisualContext);
  return (
    <div
      data-slot="dialog-body"
      className={cn(visuals.parts.body, className)}
      // Overlay bodies own the scroll region, so pure-text overflow must be keyboard reachable.
      tabIndex={0}
      {...props}
    />
  );
}

/**
 * DialogFooterProps
 *
 * Props for the DialogFooter component.
 */
type DialogFooterProps = React.ComponentProps<'div'> & {
  /** Supporting value before the footer actions. */
  meta?: React.ReactNode;
};

/** Holds the dialog's actions outside the scrolling body. */
function DialogFooter({
  className,
  children,
  meta,
  ...props
}: DialogFooterProps) {
  const visuals = React.useContext(DialogVisualContext);
  return (
    <div
      data-slot="dialog-footer"
      data-orientation="horizontal"
      className={cn(visuals.parts.footer, className)}
      {...props}
    >
      {meta != null && (
        <span
          data-slot="dialog-footer-meta"
          className={visuals.parts.footerMeta}
        >
          {meta}
        </span>
      )}
      {children}
    </div>
  );
}

/**
 * DialogTitleProps
 *
 * Props for the DialogTitle component.
 */
type DialogTitleProps = React.ComponentProps<typeof DialogPrimitive.Title>;

/**
 * The dialog's title. Place it inside DialogHeader.
 */
function DialogTitle({ className, ...props }: DialogTitleProps) {
  const visuals = React.useContext(DialogVisualContext);
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn(visuals.parts.title, className)}
      {...props}
    />
  );
}

/**
 * DialogDescriptionProps
 *
 * Props for the DialogDescription component.
 */
type DialogDescriptionProps = React.ComponentProps<
  typeof DialogPrimitive.Description
>;

/**
 * Supporting text that explains the dialog.
 */
function DialogDescription({ className, ...props }: DialogDescriptionProps) {
  const visuals = React.useContext(DialogVisualContext);
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(visuals.parts.description, className)}
      {...props}
    />
  );
}

export {
  Dialog,
  DialogBody,
  type DialogBodyProps,
  DialogClose,
  DialogContent,
  type DialogContentProps,
  DialogDescription,
  type DialogDescriptionProps,
  DialogFooter,
  type DialogFooterProps,
  DialogHeader,
  type DialogHeaderProps,
  DialogOverlay,
  type DialogOverlayProps,
  DialogPortal,
  DialogTitle,
  type DialogTitleProps,
  DialogTrigger,
};
