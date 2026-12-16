'use client';

import * as React from 'react';

import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/cn.ts';

const partClasses = {
  label: 'nx:[min-width:0]',
  icon: 'nx:inline-flex nx:shrink-0',
  loadingContent: 'nx:relative nx:grid nx:[min-width:0] nx:place-items-center',
  loadingLabel:
    'nx:col-start-1 nx:row-start-1 nx:inline-flex nx:max-w-full nx:[min-width:0] nx:items-center nx:justify-center nx:[gap:var(--nx-control-gap)] nx:group-data-[loading]/button:pending-label',
  loadingIndicator: 'nx:pending-arc nx:absolute',
};

const buttonVariants = cva(
  'nx:button-base nx:button-state nx:group/button nx:[overflow-wrap:anywhere] nx:[&_svg]:shrink-0 nx:[&_svg]:pointer-events-none',
  {
    variants: {
      variant: {
        default:
          'nx:no-underline nx:[--nx-button-fill:var(--nx-color-primary-background)] nx:[--nx-button-fill-hover:var(--nx-color-primary-background-hover)] nx:[--nx-button-fill-press:var(--nx-color-primary-background-active)] nx:[--nx-button-text:var(--nx-color-primary-foreground)] nx:[--nx-button-edge:transparent]',
        secondary:
          'nx:no-underline nx:[--nx-button-fill:var(--nx-color-secondary-background)] nx:[--nx-button-fill-hover:var(--nx-color-background-hover)] nx:[--nx-button-fill-press:var(--nx-color-background-active)] nx:[--nx-button-text:var(--nx-color-foreground)] nx:[--nx-button-edge:var(--nx-color-border-default)]',
        outline:
          'nx:no-underline nx:[--nx-button-fill:transparent] nx:[--nx-button-fill-hover:var(--nx-color-background-hover)] nx:[--nx-button-fill-press:var(--nx-color-background-active)] nx:[--nx-button-text:var(--nx-color-foreground)] nx:[--nx-button-edge:var(--nx-color-control-border)]',
        ghost:
          'nx:no-underline nx:[--nx-button-fill:transparent] nx:[--nx-button-fill-hover:var(--nx-color-background-hover)] nx:[--nx-button-fill-press:var(--nx-color-background-active)] nx:[--nx-button-text:var(--nx-color-foreground)] nx:[--nx-button-edge:transparent]',
        destructive:
          'nx:no-underline nx:[--nx-button-fill:var(--nx-color-error-background)] nx:[--nx-button-fill-hover:var(--nx-color-error-background-hover)] nx:[--nx-button-fill-press:var(--nx-color-error-background-active)] nx:[--nx-button-text:var(--nx-color-error-foreground)] nx:[--nx-button-edge:transparent]',
        error:
          'nx:no-underline nx:[--nx-button-fill:var(--nx-color-error-subtle)] nx:[--nx-button-fill-hover:var(--nx-color-error-subtle-hover)] nx:[--nx-button-fill-press:var(--nx-color-error-subtle-active)] nx:[--nx-button-text:var(--nx-color-error-subtle-foreground)] nx:[--nx-button-edge:var(--nx-color-error-border)] nx:[--nx-button-inset-hover:calc(var(--nx-borderwidth-strong)_-_var(--nx-borderwidth-default))] nx:[--nx-button-inset-press:calc(var(--nx-borderwidth-heavy)_-_var(--nx-borderwidth-default))]',
        dashed:
          'nx:no-underline nx:[--nx-button-fill:transparent] nx:[--nx-button-fill-hover:var(--nx-color-background-hover)] nx:[--nx-button-fill-press:var(--nx-color-background-active)] nx:[--nx-button-text:var(--nx-color-foreground)] nx:[--nx-button-edge:var(--nx-color-control-border)] nx:[--nx-button-edge-style:dashed]',
        link: 'nx:underline nx:[font:var(--nx-typography-font-body)] nx:[--nx-button-fill:transparent] nx:[--nx-button-fill-hover:transparent] nx:[--nx-button-fill-press:transparent] nx:[--nx-button-text:var(--nx-color-primary-subtle-foreground)] nx:[--nx-button-text-hover:var(--nx-color-primary-subtle-foreground-hover)] nx:[--nx-button-text-press:var(--nx-color-primary-subtle-foreground-active)] nx:[--nx-button-edge:transparent] nx:[--nx-button-underline:var(--nx-borderwidth-default)] nx:[--nx-button-underline-hover:var(--nx-borderwidth-strong)] nx:[--nx-button-underline-press:var(--nx-borderwidth-heavy)]',
      },
      size: {
        sm: 'nx:[min-height:max(var(--nx-control-height-sm),calc(1lh+2*var(--nx-spacing-2)))] nx:[padding-inline:var(--nx-control-inset-sm)] nx:[&_svg]:size-[var(--nx-icon-size-sm)]',
        default:
          'nx:[min-height:max(var(--nx-control-height-md),calc(1lh+2*var(--nx-spacing-2)))] nx:[padding-inline:var(--nx-control-inset-md)] nx:[&_svg]:size-[var(--nx-icon-size-md)]',
        lg: 'nx:[min-height:max(var(--nx-control-height-lg),calc(1lh+2*var(--nx-spacing-2)))] nx:[padding-inline:var(--nx-control-inset-lg)] nx:[&_svg]:size-[var(--nx-icon-size-lg)]',
        'icon-sm':
          'nx:hit-area nx:[min-height:max(var(--nx-control-height-sm),calc(1lh+2*var(--nx-spacing-2)))] nx:[width:max(var(--nx-control-height-sm),calc(1lh+2*var(--nx-spacing-2)))] nx:[padding-inline:0px] nx:[&_svg]:size-[var(--nx-icon-size-sm)]',
        icon: 'nx:[min-height:max(var(--nx-control-height-md),calc(1lh+2*var(--nx-spacing-2)))] nx:[width:max(var(--nx-control-height-md),calc(1lh+2*var(--nx-spacing-2)))] nx:[padding-inline:0px] nx:[&_svg]:size-[var(--nx-icon-size-md)]',
        'icon-lg':
          'nx:[min-height:max(var(--nx-control-height-lg),calc(1lh+2*var(--nx-spacing-2)))] nx:[width:max(var(--nx-control-height-lg),calc(1lh+2*var(--nx-spacing-2)))] nx:[padding-inline:0px] nx:[&_svg]:size-[var(--nx-icon-size-lg)]',
      },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  }
);

type ButtonVariants = NonNullable<VariantProps<typeof buttonVariants>>;
type ButtonVariant = NonNullable<ButtonVariants['variant']>;
type ButtonSize = NonNullable<ButtonVariants['size']>;

function isIconButtonSize(size: ButtonSize) {
  return size === 'icon-sm' || size === 'icon' || size === 'icon-lg';
}

interface ButtonProps extends React.ComponentProps<'button'> {
  /**
   * The action's job. Pick by what the action does, not by its look.
   *
   * - `default`: the one main action in a view, such as Save goal. Not for a second action beside it.
   * - `secondary`: an action beside the main one, such as Cancel or Set learning goal. Not for the main action.
   * - `outline`: a standalone action that needs an edge, or the chosen option in a set. Not in a row of secondary actions.
   * - `ghost`: a quiet action in a header, toolbar or list, such as Close. Not alone where it must read as a button.
   * - `destructive`: deletes or discards, and its label names what goes, such as Discard. Not for an error.
   * - `error`: fixes or retries something already in error, such as Retry upload. Not to delete or discard.
   * - `dashed`: adds an item to a list or fills an empty slot, such as Add lesson. Not for any other action.
   * - `link`: goes to another page or view, such as Read lesson notes. Not to submit a form or change data.
   */
  variant?: ButtonVariant;
  size?: ButtonSize;

  /**
   * Renders the child, such as an `<a>`, with button styles.
   * The `loading` pending arc and icon slots then don't render.
   */
  asChild?: boolean;

  /**
   * Marks the button busy and blocks activation. After the state duration a
   * pending arc replaces its content. It is not natively disabled, so a
   * focused button keeps focus and its place in the tab order. Announce the
   * result outside the button.
   */
  loading?: boolean;

  /**
   * Decorative icon before the label. Use `startIcon` or `endIcon`, not both.
   */
  startIcon?: React.ReactNode;

  /**
   * Decorative icon after the label. Use `endIcon` or `startIcon`, not both.
   */
  endIcon?: React.ReactNode;
}

function hasIconSlot(icon: React.ReactNode) {
  return icon !== undefined && icon !== null && icon !== false;
}

function ButtonIcon({
  position,
  children,
}: {
  position: 'start' | 'end';
  children: React.ReactNode;
}) {
  if (!hasIconSlot(children)) return null;
  return (
    <span
      aria-hidden="true"
      data-slot={`button-${position}-icon`}
      className={partClasses.icon}
    >
      {children}
    </span>
  );
}

/**
 * While loading, the label stays in place and still names the button. After
 * the state duration it turns to opacity 0 as the arc shows over it.
 */
function ButtonContent({
  loading,
  startIcon,
  endIcon,
  children,
}: {
  loading: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  children: React.ReactNode;
}) {
  const label =
    typeof children === 'string' ? (
      <span data-slot="button-label" className={partClasses.label}>
        {children}
      </span>
    ) : (
      children
    );
  return (
    <span
      data-slot="button-loading-content"
      className={partClasses.loadingContent}
    >
      <span
        data-slot="button-loading-label"
        className={partClasses.loadingLabel}
      >
        <ButtonIcon position="start">{startIcon}</ButtonIcon>
        {label}
        <ButtonIcon position="end">{endIcon}</ButtonIcon>
      </span>
      {loading && (
        <span
          aria-hidden="true"
          data-slot="button-loading-indicator"
          className={partClasses.loadingIndicator}
        />
      )}
    </span>
  );
}

/**
 * Triggers an action. Renders a native `<button>`, or the child element with `asChild`.
 * `disabled` sets native `disabled`. `loading` sets `aria-disabled` and `aria-busy`, so focus stays.
 * Your own `aria-busy` blocks it as `loading` does, and sets `aria-disabled`.
 * A non-button child ignores `disabled`, so Button sets `aria-disabled` and removes it from the tab order.
 * A held Enter activates once. Its repeated keydowns are default-prevented and still reach your
 * key handlers, so check `event.repeat` or `event.defaultPrevented` before acting on Enter.
 */
function Button({
  asChild = false,
  className,
  variant = 'default',
  size = 'default',
  loading = false,
  disabled,
  children,
  startIcon,
  endIcon,
  type = 'button',
  tabIndex,
  onClickCapture,
  onKeyDownCapture,
  'aria-busy': ariaBusy,
  'aria-disabled': ariaDisabled,
  ...props
}: ButtonProps) {
  const iconOnly = isIconButtonSize(size);
  const blocked =
    disabled ||
    loading ||
    ariaDisabled === true ||
    ariaDisabled === 'true' ||
    ariaBusy === true ||
    ariaBusy === 'true';

  // Capture guards also protect slotted anchors and child handlers without CSS.
  function handleClickCapture(event: React.MouseEvent<HTMLButtonElement>) {
    if (blocked) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    onClickCapture?.(event);
  }
  function handleKeyDownCapture(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (blocked && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    // A held Enter repeats its keydown. Only the first press activates.
    if (event.repeat && event.key === 'Enter') event.preventDefault();
    onKeyDownCapture?.(event);
  }

  const sharedProps = {
    'data-slot': 'button',
    'data-variant': variant,
    'data-size': size,
    'data-icon-only': iconOnly || undefined,
    'data-loading': loading || undefined,
    'data-end-icon': hasIconSlot(endIcon) || undefined,
    className: cn(buttonVariants({ variant, size }), className),
    'aria-busy': loading || ariaBusy || undefined,
    'aria-disabled': blocked || undefined,
  };

  if (asChild && React.isValidElement(children)) {
    // Slot composes child handlers first, including capture handlers. Remove those
    // two child capture hooks while blocked so the guard runs before any action.
    const child = blocked
      ? React.cloneElement(
          children as React.ReactElement<
            React.DOMAttributes<HTMLButtonElement>
          >,
          { onClickCapture: undefined, onKeyDownCapture: undefined }
        )
      : children;
    return (
      <Slot
        {...sharedProps}
        {...props}
        onClickCapture={handleClickCapture}
        onKeyDownCapture={handleKeyDownCapture}
        tabIndex={blocked ? -1 : tabIndex}
      >
        {child}
      </Slot>
    );
  }

  return (
    <button
      {...sharedProps}
      {...props}
      onClickCapture={handleClickCapture}
      onKeyDownCapture={handleKeyDownCapture}
      type={type}
      disabled={disabled}
      tabIndex={tabIndex}
    >
      <ButtonContent loading={loading} startIcon={startIcon} endIcon={endIcon}>
        {children}
      </ButtonContent>
    </button>
  );
}

export { Button, type ButtonProps, buttonVariants };
