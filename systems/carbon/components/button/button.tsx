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
    'nx:col-start-1 nx:row-start-1 nx:inline-flex nx:max-w-full nx:[min-width:0] nx:items-center nx:justify-center nx:[gap:var(--nx-control-gap)] nx:group-data-[loading]/button:hide-after-state',
  loadingIndicator: 'nx:pending-arc',
};

const buttonVariants = cva(
  'nx:button-base nx:button-state nx:group/button nx:[&_svg]:shrink-0 nx:[&_svg]:pointer-events-none',
  {
    variants: {
      variant: {
        default:
          'nx:[--nx-button-fill:var(--nx-color-primary-background)] nx:[--nx-button-fill-hover:var(--nx-color-primary-background-hover)] nx:[--nx-button-fill-press:var(--nx-color-primary-background-active)] nx:[--nx-button-text:var(--nx-color-primary-foreground)]',
        secondary:
          'nx:[--nx-button-fill:var(--nx-color-muted)] nx:[--nx-button-edge:var(--nx-color-border-default)]',
        outline: 'nx:[--nx-button-edge:var(--nx-color-control-border)]',
        ghost: '',
        destructive:
          'nx:[--nx-button-fill:var(--nx-color-error-background)] nx:[--nx-button-fill-hover:var(--nx-color-error-background-hover)] nx:[--nx-button-fill-press:var(--nx-color-error-background-active)] nx:[--nx-button-text:var(--nx-color-error-foreground)]',
        error:
          'nx:[--nx-button-fill:var(--nx-color-error-subtle)] nx:[--nx-button-fill-hover:var(--nx-color-error-subtle-hover)] nx:[--nx-button-fill-press:var(--nx-color-error-subtle-active)] nx:[--nx-button-text:var(--nx-color-error-subtle-foreground)] nx:[--nx-button-edge:var(--nx-color-error-border)] nx:[--nx-button-inset-hover:1px] nx:[--nx-button-inset-press:2px]',
        dashed:
          'nx:[--nx-button-edge:var(--nx-color-control-border)] nx:[--nx-button-edge-style:dashed]',
        link: 'nx:underline nx:[font:var(--nx-typography-font-body)] nx:[--nx-button-text:var(--nx-color-link-foreground)] nx:[--nx-button-pad-inline:4px]',
      },
      size: {
        sm: 'nx:[min-height:max(var(--nx-control-height-sm),calc(1lh+16px))] nx:[padding-inline:var(--nx-button-pad-inline,var(--nx-control-inset-sm))] nx:[&_svg]:[width:var(--nx-icon-size-sm)] nx:[&_svg]:[height:var(--nx-icon-size-sm)]',
        default:
          'nx:[min-height:max(var(--nx-control-height-md),calc(1lh+16px))] nx:[padding-inline:var(--nx-button-pad-inline,var(--nx-control-inset-md))] nx:[&_svg]:[width:var(--nx-icon-size-md)] nx:[&_svg]:[height:var(--nx-icon-size-md)]',
        lg: 'nx:[min-height:max(var(--nx-control-height-lg),calc(1lh+16px))] nx:[padding-inline:var(--nx-button-pad-inline,var(--nx-control-inset-lg))] nx:[&_svg]:[width:var(--nx-icon-size-lg)] nx:[&_svg]:[height:var(--nx-icon-size-lg)]',
        'icon-sm':
          'nx:hit-area nx:[min-height:max(var(--nx-control-height-sm),calc(1lh+16px))] nx:[min-width:max(var(--nx-control-height-sm),calc(1lh+16px))] nx:[padding-inline:0px] nx:[&_svg]:[width:var(--nx-icon-size-sm)] nx:[&_svg]:[height:var(--nx-icon-size-sm)]',
        icon: 'nx:hit-area nx:[min-height:max(var(--nx-control-height-md),calc(1lh+16px))] nx:[min-width:max(var(--nx-control-height-md),calc(1lh+16px))] nx:[padding-inline:0px] nx:[&_svg]:[width:var(--nx-icon-size-md)] nx:[&_svg]:[height:var(--nx-icon-size-md)]',
        'icon-lg':
          'nx:hit-area nx:[min-height:max(var(--nx-control-height-lg),calc(1lh+16px))] nx:[min-width:max(var(--nx-control-height-lg),calc(1lh+16px))] nx:[padding-inline:0px] nx:[&_svg]:[width:var(--nx-icon-size-lg)] nx:[&_svg]:[height:var(--nx-icon-size-lg)]',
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
  variant?: ButtonVariant;
  size?: ButtonSize;

  /**
   * Renders the child, such as an `<a>`, with button styles.
   * The `loading` ring and icon slots then don't render.
   */
  asChild?: boolean;

  /**
   * Marks the button busy and blocks activation. It keeps focus, and a ring
   * replaces its content after one state duration.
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

/** While loading, the label stays in place at opacity 0, so it still names the button. */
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
 * A non-button child ignores `disabled`, so Button sets `aria-disabled` and removes it from the tab order.
 * A pending button, slotted or not, stays focusable with `aria-disabled`, so a focused Save keeps focus.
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
  const disabledByCaller =
    disabled || ariaDisabled === true || ariaDisabled === 'true';
  const blocked = disabledByCaller || loading;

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
    // A held Enter presses once. Its repeats would press whatever takes focus
    // next, such as the close button of the dialog this button opened.
    if (event.key === 'Enter' && event.repeat) event.preventDefault();
    onKeyDownCapture?.(event);
  }

  const slotted = asChild && React.isValidElement(children);
  const sharedProps = {
    'data-slot': 'button',
    'data-variant': variant,
    'data-size': size,
    'data-icon-only': iconOnly || undefined,
    'data-loading': loading || undefined,
    'data-end-icon': (!slotted && hasIconSlot(endIcon)) || undefined,
    className: cn(buttonVariants({ variant, size }), className),
    'aria-busy': loading || ariaBusy || undefined,
    'aria-disabled': disabled || loading || ariaDisabled || undefined,
  };

  if (slotted) {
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
        tabIndex={disabledByCaller ? -1 : tabIndex}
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
