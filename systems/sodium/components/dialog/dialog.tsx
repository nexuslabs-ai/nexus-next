'use client';

import * as React from 'react';

import * as DialogPrimitive from '@radix-ui/react-dialog';

import { cn } from '../../lib/cn.ts';
import { usePortalContainer } from '../../scope/portal-context.ts';
import { Button } from '../button/button.tsx';

import { CloseIcon } from './close-icon.tsx';
import { containsComposedSlot } from './overlay-layout.ts';

const partClasses = {
  overlay:
    'nx:fixed nx:[inset:0] nx:[z-index:var(--nx-z-index-modal)] nx:scrim-presence',
  content:
    'nx:fixed nx:top-1/2 nx:left-1/2 nx:-translate-x-1/2 nx:-translate-y-1/2 nx:flex nx:flex-col nx:box-border nx:[min-height:0] nx:[width:calc(100%-32px)] nx:[max-height:calc(100svh-64px)] nx:[border:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)] nx:[border-radius:var(--nx-radius-default)] nx:[background:var(--nx-color-popover)] nx:[color:var(--nx-color-foreground)] nx:[box-shadow:none] nx:[font:var(--nx-typography-font-body-sm)] nx:[z-index:var(--nx-z-index-modal)] nx:outline-hidden nx:dialog-presence',
  // Fills the panel, which never clips. The body scrolls while the header and
  // footer fit. When they leave the body no room, this scrolls instead, so
  // every control stays reachable.
  scroll: 'nx:flex nx:flex-col nx:[min-height:0] nx:overflow-y-auto',
  // Row 1 holds the title, meta and close action. A description takes row 2.
  header:
    'nx:grid nx:shrink-0 nx:[grid-template-columns:minmax(0,1fr)] nx:items-center nx:box-border nx:[min-width:0] nx:[min-height:var(--nx-layout-header-height)] nx:[column-gap:12px] nx:[padding:5px_12px] nx:[border-block-end:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)]',
  headerMeta:
    'nx:[grid-row:1] nx:[min-width:0] nx:[font:var(--nx-typography-font-code-sm)] nx:[color:var(--nx-color-muted-foreground)] nx:[overflow-wrap:anywhere]',
  title:
    'nx:[grid-row:1] nx:[margin:0] nx:[min-width:0] nx:truncate nx:[font:var(--nx-typography-font-header)]',
  description:
    'nx:[margin:0] nx:[min-width:0] nx:[max-width:var(--nx-typography-measure-hint)] nx:[color:var(--nx-color-muted-foreground)] nx:[overflow-wrap:anywhere] nx:[[data-slot=dialog-header]>&]:[grid-row:2] nx:[[data-slot=dialog-header]>&]:[padding-block-end:7px]',
  body: 'nx:flex nx:flex-col nx:[gap:12px] nx:[min-height:0] nx:overflow-y-auto nx:overscroll-contain nx:[padding:12px] nx:[scroll-padding:12px] nx:focus-visible:[outline:var(--nx-borderwidth-focus)_solid_var(--nx-color-focus-default)] nx:focus-visible:[outline-offset:calc(var(--nx-borderwidth-focus)*-1)]',
  footer:
    'nx:flex nx:shrink-0 nx:flex-wrap nx:items-center nx:justify-end nx:box-border nx:[min-width:0] nx:[gap:8px] nx:[padding:12px] nx:[border-block-start:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)]',
  footerMeta:
    'nx:[min-width:0] nx:[margin-inline-end:auto] nx:[font:var(--nx-typography-font-code-sm)] nx:[color:var(--nx-color-muted-foreground)] nx:[overflow-wrap:anywhere]',
  // Shifted past the inset so the glyph, not the button, ends on it.
  close:
    'nx:relative nx:[grid-row:1] nx:[margin-inline-start:auto] nx:[inset-inline-end:calc((var(--nx-control-height-sm)-var(--nx-icon-size-md))/-2)]',
};

const sizeClasses = {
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
  const scopeContainer = usePortalContainer();
  // A scoped, initially open dialog waits for the scope's element, never body.
  if (scopeContainer === null) return null;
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
 * Semi-transparent backdrop behind the dialog. A press on it never moves
 * focus, so a dialog that refuses to close keeps focus where it was.
 */
function DialogOverlay({
  className,
  onMouseDown,
  ...props
}: DialogOverlayProps) {
  function keepFocus(event: React.MouseEvent<HTMLDivElement>) {
    event.preventDefault();
    onMouseDown?.(event);
  }

  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn(partClasses.overlay, className)}
      {...props}
      onMouseDown={keepFocus}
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

  /** Maximum panel width: 400, 480 or 640px. */
  size?: keyof typeof sizeClasses;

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
 * Makes the panel inert while it closes. Radix keeps a closing panel mounted,
 * with focus still inside it, until its exit ends. Inert, it takes no pointer
 * or key input, so a click or Enter or Space can't press a control in it.
 * Radix still returns focus to the trigger once the panel unmounts. Returns
 * the cleanup.
 */
function inertWhileClosing(panel: HTMLElement) {
  const update = () => {
    panel.inert = panel.getAttribute('data-state') === 'closed';
  };
  const observer = new MutationObserver(update);
  observer.observe(panel, { attributeFilter: ['data-state'] });
  update();
  return () => observer.disconnect();
}

/** Hands `element` to a caller's ref and returns how to take it back. */
function attachRef<T>(ref: React.Ref<T> | undefined, element: T): () => void {
  if (typeof ref === 'function') {
    const cleanup = ref(element);
    return () => {
      if (typeof cleanup === 'function') cleanup();
      else ref(null);
    };
  }
  if (ref) ref.current = element;
  return () => {
    if (ref) ref.current = null;
  };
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
  ref,
  onEscapeKeyDown,
  ...props
}: DialogContentProps) {
  const showGeneratedHeader =
    !containsComposedSlot(children, DialogHeader) &&
    (title != null || description != null || showCloseButton);
  const showGeneratedBody =
    !containsComposedSlot(children, DialogBody) && body != null;
  const panelRef = React.useCallback(
    (panel: HTMLDivElement) => {
      const stopWatching = inertWhileClosing(panel);
      const detach = attachRef(ref, panel);
      return () => {
        stopWatching();
        detach();
      };
    },
    [ref]
  );

  // An Escape that ends text composition belongs to the input method. It
  // neither closes the dialog nor reaches the caller.
  function dismissUnlessComposing(event: KeyboardEvent) {
    if (event.isComposing || event.keyCode === 229) {
      event.preventDefault();
      return;
    }
    onEscapeKeyDown?.(event);
  }

  return (
    <DialogPortal>
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        data-variant="default"
        data-orientation="horizontal"
        data-size={size}
        className={cn(partClasses.content, sizeClasses[size], className)}
        ref={panelRef}
        onEscapeKeyDown={dismissUnlessComposing}
        {...props}
      >
        <div data-slot="dialog-scroll" className={partClasses.scroll}>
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
        </div>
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
      className={cn(partClasses.header, className)}
      {...props}
    >
      {children}
      {meta != null && (
        <span data-slot="dialog-header-meta" className={partClasses.headerMeta}>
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
            className={partClasses.close}
          >
            <CloseIcon aria-hidden="true" />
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
 * Makes the body a tab stop only while its content overflows, so keyboard
 * users can scroll it and no one tabs through an empty stop. A resize of the
 * body or a child, or content added, removed or edited, updates it. A body
 * with focus keeps its stop until focus leaves, so focus never drops out of
 * the dialog. Returns the cleanup.
 */
function tabStopWhileOverflowing(body: HTMLElement) {
  function update() {
    if (body.scrollHeight > body.clientHeight) body.tabIndex = 0;
    else if (document.activeElement !== body) body.removeAttribute('tabindex');
  }
  const resizes = new ResizeObserver(update);
  // Observing again is harmless, so every change re-observes every child.
  function observeContent() {
    resizes.observe(body);
    for (const child of body.children) resizes.observe(child);
    update();
  }
  observeContent();
  const mutations = new MutationObserver(observeContent);
  mutations.observe(body, {
    childList: true,
    characterData: true,
    subtree: true,
  });
  body.addEventListener('blur', update);
  return () => {
    resizes.disconnect();
    mutations.disconnect();
    body.removeEventListener('blur', update);
  };
}

/**
 * Holds the dialog's main content. Scrolls when the content overflows, and is
 * then a tab stop.
 */
function DialogBody({ className, ref, ...props }: DialogBodyProps) {
  const bodyRef = React.useCallback(
    (body: HTMLDivElement) => {
      const stopTracking = tabStopWhileOverflowing(body);
      const detach = attachRef(ref, body);
      return () => {
        stopTracking();
        detach();
      };
    },
    [ref]
  );
  return (
    <div
      ref={bodyRef}
      data-slot="dialog-body"
      className={cn(partClasses.body, className)}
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
      className={cn(partClasses.footer, className)}
      {...props}
    >
      {meta != null && (
        <span data-slot="dialog-footer-meta" className={partClasses.footerMeta}>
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
      className={cn(partClasses.title, className)}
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
      className={cn(partClasses.description, className)}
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
