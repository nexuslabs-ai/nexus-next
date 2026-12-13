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
  // The panel is the container its footer queries. It never clips, so the
  // dim layer that dialog-presence draws covers its border. Its top edge sits
  // at --nx-overlay-top, so content that grows moves only what is below it.
  // A panel too tall to end 32px above the viewport's bottom moves up until it
  // does, which the height cap always allows.
  content:
    'nx:@container nx:fixed nx:[top:var(--nx-overlay-top)] nx:left-1/2 nx:[translate:-50%_min(0px,calc(100svh-32px-var(--nx-overlay-top)-100%))] nx:flex nx:flex-col nx:box-border nx:[min-height:0] nx:[max-height:var(--nx-overlay-max-height)] nx:[border:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)] nx:[border-radius:var(--nx-radius-overlay)] nx:[background:var(--nx-color-container)] nx:[color:var(--nx-color-foreground)] nx:[box-shadow:var(--nx-shadow-overlay)] nx:[font:var(--nx-typography-font-body)] nx:[z-index:var(--nx-z-index-modal)] nx:outline-hidden nx:dialog-presence',
  // Fills the panel. The body scrolls while the header and footer fit. When
  // they leave the body no room, this scrolls instead, so every control stays
  // reachable. Like the body, it stops a control 20px short of its edge, so
  // the control's ring shows. It rounds with the panel, and so do its first
  // and last parts, so a scrollbar or the body's inset focus ring keeps the
  // panel's corners.
  scroll:
    'nx:flex nx:flex-col nx:[min-height:0] nx:overflow-y-auto nx:[scroll-padding:var(--nx-overlay-padding)] nx:[--nx-overlay-inner-radius:calc(var(--nx-radius-overlay)_-_var(--nx-borderwidth-default))] nx:[border-radius:var(--nx-overlay-inner-radius)] nx:[&>:first-child]:[border-top-left-radius:var(--nx-overlay-inner-radius)] nx:[&>:first-child]:[border-top-right-radius:var(--nx-overlay-inner-radius)] nx:[&>:last-child]:[border-bottom-left-radius:var(--nx-overlay-inner-radius)] nx:[&>:last-child]:[border-bottom-right-radius:var(--nx-overlay-inner-radius)]',
  // Row 1 holds the title, meta and close action. The title and meta share
  // their first baseline. A description takes row 2.
  header:
    'nx:grid nx:shrink-0 nx:[grid-template-columns:minmax(0,1fr)] nx:items-baseline nx:box-border nx:[min-width:0] nx:[gap:4px_12px] nx:[padding:var(--nx-overlay-padding)]',
  headerMeta:
    'nx:[grid-row:1] nx:[min-width:0] nx:[font:var(--nx-typography-font-caption)] nx:[letter-spacing:var(--nx-typography-letterspacing-caption)] nx:[color:var(--nx-color-muted-foreground)] nx:[overflow-wrap:anywhere]',
  title:
    'nx:[grid-row:1] nx:[margin:0] nx:[min-width:0] nx:[overflow-wrap:anywhere] nx:hyphens-auto nx:text-balance nx:[font:var(--nx-typography-font-title)]',
  description:
    'nx:[margin:0] nx:[min-width:0] nx:[max-width:65ch] nx:[color:var(--nx-color-muted-foreground)] nx:[overflow-wrap:anywhere] nx:[[data-slot=dialog-header]>&]:[grid-row:2]',
  body: 'nx:flex nx:flex-col nx:[gap:12px] nx:[min-height:0] nx:overflow-y-auto nx:overscroll-contain nx:[padding:var(--nx-overlay-padding)] nx:[scroll-padding:var(--nx-overlay-padding)] nx:focus-inset',
  // Below a 480px panel the actions stack at full width, in source order.
  footer:
    'nx:flex nx:shrink-0 nx:flex-wrap nx:items-center nx:justify-end nx:box-border nx:[min-width:0] nx:[gap:8px] nx:[padding:var(--nx-overlay-padding)] nx:[border-block-start:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)] nx:@max-[480px]:flex-col nx:@max-[480px]:items-stretch',
  footerMeta:
    'nx:[min-width:0] nx:[margin-inline-end:auto] nx:[font:var(--nx-typography-font-caption)] nx:[letter-spacing:var(--nx-typography-letterspacing-caption)] nx:[color:var(--nx-color-muted-foreground)] nx:[overflow-wrap:anywhere]',
  // One title line tall and at the top of the row, so the close button
  // centres on the title's first line box and overflows into the padding.
  closeCell:
    'nx:[grid-row:1] nx:self-start nx:flex nx:items-center nx:[height:1lh] nx:[margin-inline-start:auto] nx:[font:var(--nx-typography-font-title)]',
  // The cell is as wide as the button, so 100% is the button's width. The
  // shift puts the glyph, not the button, on the inset. It stops where the
  // focus ring meets the panel's padding box, so the scroll area never clips
  // the button or its ring.
  close:
    'nx:relative nx:[inset-inline-end:calc(min((100%-var(--nx-icon-size-sm))/2,var(--nx-overlay-padding)-var(--nx-borderwidth-focus)-var(--nx-focus-offset))*-1)]',
};

const sizeClasses = {
  sm: 'nx:[width:min(var(--nx-overlay-width-sm),100%-2*var(--nx-overlay-gutter))]',
  default:
    'nx:[width:min(var(--nx-overlay-width-md),100%-2*var(--nx-overlay-gutter))]',
  lg: 'nx:[width:min(var(--nx-overlay-width-lg),100%-2*var(--nx-overlay-gutter))]',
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
 * Elements that have started their entry. Radix attaches a ref again whenever
 * its own refs change, and the entry must run once per element.
 */
const entered = new WeakSet<Element>();

/**
 * Lets an element that mounted in its closed look, through `data-entering`,
 * transition to open on the next frame. The closed look is read at once, so
 * the transition has a start.
 */
function enterOnNextFrame(element: HTMLElement) {
  if (entered.has(element)) return;
  entered.add(element);
  getComputedStyle(element).getPropertyValue('opacity');
  requestAnimationFrame(() => element.removeAttribute('data-entering'));
}

/**
 * Semi-transparent backdrop behind the dialog.
 */
function DialogOverlay({ className, ref, ...props }: DialogOverlayProps) {
  const overlayRef = React.useCallback(
    (overlay: HTMLDivElement) => {
      enterOnNextFrame(overlay);
      const detach = attachRef(ref, overlay);
      return () => {
        detach();
      };
    },
    [ref]
  );
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      data-entering=""
      className={cn(partClasses.overlay, className)}
      ref={overlayRef}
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

  /** Panel width: 384, 560 or 720px, kept 16px clear of each viewport edge. */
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
 * or key input, so Enter or Space can't press a control in it. Radix still
 * returns focus to the trigger once the panel unmounts. Returns the cleanup.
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
      enterOnNextFrame(panel);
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
        data-entering=""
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
        <span data-slot="dialog-close" className={partClasses.closeCell}>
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
        </span>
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
 * Makes the body a Tab stop only while its content overflows, so a keyboard
 * user can scroll it and nobody tabs through an empty stop. It watches the
 * body, each child and the children that arrive later, so content that grows
 * at the height cap counts too. A focused body keeps its stop until focus
 * leaves, so focus never drops to the page. Returns the cleanup.
 */
function tabStopWhileOverflowing(body: HTMLElement) {
  const update = () => {
    if (body.scrollHeight > body.clientHeight) body.tabIndex = 0;
    else if (document.activeElement !== body) body.removeAttribute('tabindex');
  };
  const resize = new ResizeObserver(update);
  resize.observe(body);
  for (const child of body.children) resize.observe(child);
  const arrivals = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (node instanceof Element) resize.observe(node);
      }
    }
    update();
  });
  arrivals.observe(body, { childList: true });
  body.addEventListener('blur', update);
  update();
  return () => {
    resize.disconnect();
    arrivals.disconnect();
    body.removeEventListener('blur', update);
  };
}

/** Hands `element` to a caller's ref and returns how to take it back. */
function attachRef<T>(ref: React.Ref<T> | undefined, element: T) {
  if (typeof ref === 'function') {
    const cleanup = ref(element);
    return () => (typeof cleanup === 'function' ? cleanup() : ref(null));
  }
  if (ref) ref.current = element;
  return () => {
    if (ref) ref.current = null;
  };
}

/**
 * Holds the dialog's main content. Scrolls when the content overflows.
 */
function DialogBody({ className, ref, tabIndex, ...props }: DialogBodyProps) {
  const bodyRef = React.useCallback(
    (body: HTMLDivElement) => {
      // A caller's own tabIndex wins over the overflow check.
      const stopTracking =
        tabIndex === undefined ? tabStopWhileOverflowing(body) : undefined;
      const detach = attachRef(ref, body);
      return () => {
        stopTracking?.();
        detach();
      };
    },
    [ref, tabIndex]
  );
  return (
    <div
      data-slot="dialog-body"
      className={cn(partClasses.body, className)}
      ref={bodyRef}
      tabIndex={tabIndex}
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
