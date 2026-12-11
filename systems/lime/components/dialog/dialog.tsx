'use client';

import * as React from 'react';

import * as DialogPrimitive from '@radix-ui/react-dialog';

import { cn } from '../../lib/cn.ts';
import { usePortalContainer } from '../../scope/portal-context.ts';
import { Button } from '../button/button.tsx';

import { CloseIcon } from './close-icon.tsx';
import { containsComposedSlot } from './overlay-layout.ts';

const parts = {
  overlay:
    'nx:fixed nx:[inset:0] nx:[z-index:var(--nx-z-index-modal)] nx:[background:var(--nx-color-overlay)] nx:scrim-presence',
  // The transparent border draws the panel edge in forced colors. Padding and
  // the close offsets are 1px smaller, so content sits 24px and the close 12px
  // from the outer edge.
  content:
    'nx:fixed nx:top-1/2 nx:left-1/2 nx:-translate-x-1/2 nx:-translate-y-1/2 nx:flex nx:[min-height:0] nx:flex-col nx:[gap:16px] nx:[width:calc(100vw-32px)] nx:[max-height:calc(100svh-64px)] nx:[padding:23px] nx:[border:1px_solid_transparent] nx:[border-radius:var(--nx-radius-sheet)] nx:[background:var(--nx-color-popover)] nx:[color:var(--nx-color-foreground)] nx:[box-shadow:var(--nx-shadow-overlay)] nx:[font:var(--nx-typography-font-body)] nx:[z-index:var(--nx-z-index-modal)] nx:outline-hidden nx:dialog-presence',
  header:
    'nx:flex nx:shrink-0 nx:flex-col nx:[gap:6px] nx:[padding-inline-end:32px]',
  headerMeta: 'nx:[color:var(--nx-color-muted-foreground-subtle)]',
  title:
    'nx:[margin:0] nx:[overflow-wrap:anywhere] nx:[font-size:calc(var(--nx-typography-size-xl)*var(--nx-ui-scale))] nx:[font-weight:600] nx:[line-height:var(--nx-typography-line-height-tight)] nx:[letter-spacing:var(--nx-typography-letterspacing-tight)]',
  description:
    'nx:[margin:0] nx:[color:var(--nx-color-muted-foreground)] nx:[overflow-wrap:anywhere]',
  body: 'nx:flex nx:flex-col nx:[gap:16px] nx:[min-height:0] nx:overflow-y-auto nx:overscroll-contain nx:[padding:2px] nx:[margin:-2px] nx:focus-visible:[outline:var(--nx-borderwidth-focus)_solid_var(--nx-color-focus-default)]',
  footer:
    'nx:flex nx:shrink-0 nx:flex-col-reverse nx:[gap:8px] nx:sm:flex-row nx:sm:flex-wrap nx:sm:justify-end',
  footerMeta:
    'nx:[color:var(--nx-color-muted-foreground-subtle)] nx:sm:[margin-inline-end:auto]',
  close: 'nx:absolute nx:[inset-inline-end:11px] nx:[top:11px]',
  closeIcon: 'nx:[width:20px] nx:[height:20px]',
};

const sizes = {
  sm: 'nx:[max-width:var(--nx-overlay-width-sm)]',
  default: 'nx:[max-width:var(--nx-overlay-width-md)]',
  lg: 'nx:[max-width:var(--nx-overlay-width-lg)]',
};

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
 * Renders into the enclosing SystemScope's portal element, so the overlay keeps
 * the scope's mode and preferences. Outside a scope it renders into document.body.
 */
function DialogPortal({
  container,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  // Null before the scope's element mounts. Radix's Portal also renders nothing
  // until its own layout effect runs, and the scope sets its element in that same
  // commit, so an initially open dialog lands in the scope, never in body.
  const scopeContainer = usePortalContainer();
  return (
    <DialogPrimitive.Portal
      {...props}
      container={scopeContainer ?? container}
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
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn(parts.overlay, className)}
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

  /** Maximum panel width: 384, 480 or 640px. */
  size?: keyof typeof sizes;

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
        className={cn(parts.content, sizes[size], className)}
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
  const showCloseButton = React.useContext(DialogCloseContext);
  return (
    <div
      data-slot="dialog-header"
      data-variant="default"
      className={cn(parts.header, className)}
      {...props}
    >
      {children}
      {meta != null && (
        <span data-slot="dialog-header-meta" className={parts.headerMeta}>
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
            className={parts.close}
          >
            <CloseIcon aria-hidden="true" className={parts.closeIcon} />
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
  return (
    <div
      data-slot="dialog-body"
      className={cn(parts.body, className)}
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
  return (
    <div
      data-slot="dialog-footer"
      data-orientation="horizontal"
      className={cn(parts.footer, className)}
      {...props}
    >
      {meta != null && (
        <span data-slot="dialog-footer-meta" className={parts.footerMeta}>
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
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn(parts.title, className)}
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
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn(parts.description, className)}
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
