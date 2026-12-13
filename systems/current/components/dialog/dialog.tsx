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
  // The panel's top sits at --nx-overlay-top, so content that grows moves
  // only what is below it. A panel too tall for that sits where centering
  // puts it, never lower, so it keeps the height cap's margin below.
  content:
    'nx:@container nx:fixed nx:[top:var(--nx-overlay-top)] nx:left-1/2 nx:[translate:-50%_min(0px,calc((100svh-100%)/2-var(--nx-overlay-top)))] nx:flex nx:flex-col nx:box-border nx:[min-height:0] nx:[max-height:var(--nx-overlay-max-height)] nx:[border:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)] nx:[border-radius:var(--nx-radius-sheet)] nx:[background:var(--nx-color-popover)] nx:[color:var(--nx-color-foreground)] nx:[box-shadow:var(--nx-shadow-overlay)] nx:[font:var(--nx-typography-font-body)] nx:[z-index:var(--nx-z-index-modal)] nx:outline-hidden nx:dialog-presence',
  // Three columns: the title, which keeps at least 12ch, then the meta and the
  // close action. The 12ch floor gives way to the close action's column in a
  // narrow header. An empty column takes no width, as the 12px gaps are their
  // start margins. Row 1 is at least one title line and holds the meta and
  // the close action, both on the title's first line. The title runs on
  // through row 2, and a description takes row 3 across the header, 8px
  // under the title or a taller meta. Below a 30rem (480px) panel the meta
  // drops to row 4, so the title keeps the width.
  header:
    'nx:grid nx:shrink-0 nx:[grid-template-columns:minmax(min(12ch,100%-var(--nx-spacing-3)-max(var(--nx-control-height-sm),1lh+2*var(--nx-spacing-2))),1fr)_auto_auto] nx:[grid-template-rows:minmax(var(--nx-typography-line-height-title),auto)] nx:items-start nx:box-border nx:[min-width:0] nx:[padding:var(--nx-overlay-padding)]',
  headerMeta:
    'nx:[grid-row:1] nx:[grid-column:2] nx:[margin-inline-start:var(--nx-spacing-3)] nx:@max-[30rem]:[grid-row:4] nx:@max-[30rem]:[grid-column:1/-1] nx:@max-[30rem]:[margin-inline-start:0] nx:[min-width:0] nx:[padding-block:calc((var(--nx-typography-line-height-title)-1lh)/2)] nx:[font:var(--nx-typography-font-caption)] nx:[color:var(--nx-color-muted-foreground)] nx:[overflow-wrap:anywhere]',
  title:
    'nx:[grid-row:1/span_2] nx:[grid-column:1] nx:[margin:0] nx:[min-width:0] nx:[font:var(--nx-typography-font-title)] nx:[color:var(--nx-color-foreground)] nx:[overflow-wrap:anywhere] nx:text-balance',
  description:
    'nx:[margin:0] nx:[min-width:0] nx:[font:var(--nx-typography-font-body)] nx:[color:var(--nx-color-muted-foreground)] nx:[overflow-wrap:anywhere] nx:[[data-slot=dialog-header]>&]:[grid-row:3] nx:[[data-slot=dialog-header]>&]:[grid-column:1/-1] nx:[[data-slot=dialog-header]>&]:[margin-block-start:var(--nx-spacing-2)]',
  body: 'nx:flex nx:flex-col nx:[gap:var(--nx-spacing-4)] nx:[min-height:0] nx:overflow-y-auto nx:overscroll-contain nx:[padding:var(--nx-overlay-padding)] nx:[scroll-padding:var(--nx-overlay-padding)] nx:focus-visible:[outline:var(--nx-borderwidth-focus)_solid_var(--nx-color-focus-default)] nx:focus-visible:[outline-offset:calc(var(--nx-borderwidth-focus)*-1)]',
  // The panel is the container: below 30rem (480px) the actions stack at full
  // width, in reading order. The meta keeps one caption line even while empty,
  // so a status that fills it moves no stacked action.
  footer:
    'nx:flex nx:shrink-0 nx:flex-wrap nx:items-center nx:justify-end nx:box-border nx:[min-width:0] nx:[gap:var(--nx-control-gap)] nx:[padding:var(--nx-overlay-padding)] nx:[border-block-start:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)] nx:@max-[30rem]:flex-col nx:@max-[30rem]:items-stretch',
  footerMeta:
    'nx:[min-width:0] nx:[min-height:1lh] nx:[margin-inline-end:auto] nx:[font:var(--nx-typography-font-caption)] nx:[color:var(--nx-color-muted-foreground)] nx:[overflow-wrap:anywhere]',
  // Centered on the title's first line by negative block margins that leave
  // it one title line tall, so it reaches past the line without pushing the
  // description down, and a taller meta cannot move it. Shifted past the inset
  // so the glyph, not the button, ends on it.
  close:
    'nx:relative nx:[grid-row:1] nx:[grid-column:3] nx:self-start nx:[margin-block:calc((var(--nx-typography-line-height-title)-max(var(--nx-control-height-sm),calc(1lh+2*var(--nx-spacing-2))))/2)] nx:[margin-inline-start:var(--nx-spacing-3)] nx:[inset-inline-end:calc((var(--nx-control-height-sm)-var(--nx-icon-size-sm))/-2)]',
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
 * Starts the entry of an element that mounted in its closed look, through
 * `data-entering`. Reading the closed look gives the transition its start,
 * and dropping the marker gives its end. Radix attaches a ref again whenever
 * its own refs change, and the missing marker makes that a no-op.
 */
function enter(element: HTMLElement) {
  if (!element.hasAttribute('data-entering')) return;
  getComputedStyle(element).getPropertyValue('opacity');
  element.removeAttribute('data-entering');
}

/**
 * Semi-transparent backdrop behind the dialog. A press on it never moves
 * focus, so a dialog that refuses to close keeps focus where it was.
 */
function DialogOverlay({
  className,
  ref,
  onMouseDown,
  ...props
}: DialogOverlayProps) {
  const overlayRef = React.useCallback(
    (overlay: HTMLDivElement) => {
      enter(overlay);
      return attachRef(ref, overlay);
    },
    [ref]
  );

  function keepFocus(event: React.MouseEvent<HTMLDivElement>) {
    event.preventDefault();
    onMouseDown?.(event);
  }

  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      data-entering=""
      className={cn(partClasses.overlay, className)}
      ref={overlayRef}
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

  /** Panel width: 400, 560 or 720px, within 16px of the page edges. */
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
 * The dialog panel. Renders in a portal above an overlay. An Escape that ends
 * an input method's composition neither closes it nor reaches
 * `onEscapeKeyDown`. While it closes it is inert, so it takes no input.
 */
function DialogContent({
  className,
  children,
  title,
  description,
  body,
  showCloseButton = true,
  size = 'default',
  onEscapeKeyDown,
  ref,
  ...props
}: DialogContentProps) {
  const panelRef = React.useCallback(
    (panel: HTMLDivElement) => {
      enter(panel);
      const stopWatching = inertWhileClosing(panel);
      const detach = attachRef(ref, panel);
      return () => {
        stopWatching();
        detach();
      };
    },
    [ref]
  );

  // Radix dismisses on any Escape keydown that is not default-prevented.
  function ignoreComposingEscape(event: KeyboardEvent) {
    if (event.isComposing || event.keyCode === 229) {
      event.preventDefault();
      return;
    }
    onEscapeKeyDown?.(event);
  }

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
        data-entering=""
        data-variant="default"
        data-orientation="horizontal"
        data-size={size}
        className={cn(partClasses.content, sizeClasses[size], className)}
        ref={panelRef}
        {...props}
        onEscapeKeyDown={ignoreComposingEscape}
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
    else if (body.ownerDocument.activeElement !== body) {
      body.removeAttribute('tabindex');
    }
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

/** Hands `node` to a caller's ref and returns what takes it back. */
function attachRef<T>(ref: React.Ref<T> | undefined, node: T): () => void {
  if (typeof ref === 'function') {
    const cleanup = ref(node);
    return () => {
      if (typeof cleanup === 'function') cleanup();
      else ref(null);
    };
  }
  if (ref) ref.current = node;
  return () => {
    if (ref) ref.current = null;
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
