'use client';

import * as React from 'react';

import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/cn.ts';

const partClasses = {
  label: 'nx:[min-width:0] nx:truncate',
  icon: 'nx:inline-flex nx:shrink-0',
  loadingContent: 'nx:relative nx:grid nx:[min-width:0] nx:place-items-center',
  loadingLabel:
    'nx:col-start-1 nx:row-start-1 nx:inline-flex nx:max-w-full nx:[min-width:0] nx:items-center nx:justify-center nx:[gap:6px] nx:group-data-[loading]/button:pending-label',
  loadingIndicator: 'nx:pending-mark nx:absolute',
};

const buttonVariants = cva(
  'nx:button-base nx:button-state nx:group/button nx:[&_svg]:[width:var(--nx-icon-size-md)] nx:[&_svg]:[height:var(--nx-icon-size-md)] nx:[&_svg]:shrink-0 nx:[&_svg]:pointer-events-none',
  {
    variants: {
      variant: {
        default:
          'nx:light nx:[--nx-button-fill:var(--nx-color-primary-background)] nx:[--nx-button-fill-hover:var(--nx-color-primary-background-hover)] nx:[--nx-button-fill-press:var(--nx-color-primary-background-active)] nx:[--nx-button-text:var(--nx-color-primary-foreground)] nx:[--nx-button-text-hover:var(--nx-color-primary-foreground)] nx:[--nx-button-edge:var(--nx-color-primary-border)] nx:[--nx-button-edge-hover:var(--nx-color-primary-border-hover)] nx:[--nx-button-ring:var(--nx-color-primary-ring)] nx:[--nx-button-light:var(--nx-color-primary-light)] nx:[--nx-button-light-hover:var(--nx-color-primary-light-hover)]',
        secondary:
          'nx:light nx:[--nx-button-fill:var(--nx-color-secondary-background)] nx:[--nx-button-fill-hover:var(--nx-color-secondary-background-hover)] nx:[--nx-button-fill-press:var(--nx-color-secondary-background-active)] nx:[--nx-button-text:var(--nx-color-foreground)] nx:[--nx-button-text-hover:var(--nx-color-foreground)] nx:[--nx-button-edge:var(--nx-color-secondary-border)] nx:[--nx-button-edge-hover:var(--nx-color-secondary-border-hover)] nx:[--nx-button-ring:var(--nx-color-secondary-ring)] nx:[--nx-button-light:var(--nx-color-secondary-light)] nx:[--nx-button-light-hover:var(--nx-color-secondary-light-hover)]',
        ghost:
          'nx:[--nx-button-fill:transparent] nx:[--nx-button-fill-hover:var(--nx-color-background-hover)] nx:[--nx-button-fill-press:var(--nx-color-background-active)] nx:[--nx-button-fill-disabled:transparent] nx:[--nx-button-text:var(--nx-color-muted-foreground)] nx:[--nx-button-text-hover:var(--nx-color-foreground)] nx:[--nx-button-edge:transparent] nx:[--nx-button-edge-hover:transparent] nx:[--nx-button-edge-disabled:transparent]',
        destructive:
          'nx:[--nx-button-fill:var(--nx-color-error-subtle)] nx:[--nx-button-fill-hover:var(--nx-color-error-subtle)] nx:[--nx-button-fill-press:var(--nx-color-error-subtle)] nx:[--nx-button-text:var(--nx-color-error-subtle-foreground)] nx:[--nx-button-text-hover:var(--nx-color-error-subtle-foreground)] nx:[--nx-button-edge:var(--nx-color-error-border)] nx:[--nx-button-edge-hover:var(--nx-color-error-border)] nx:[--nx-button-overlay-hover:var(--nx-color-background-hover)] nx:[--nx-button-overlay-press:var(--nx-color-background-active)]',
      },
      size: {
        sm: 'nx:[min-height:max(var(--nx-control-height-sm),calc(1lh+8px))] nx:[font:var(--nx-typography-font-label-sm)] nx:[letter-spacing:var(--nx-typography-letterspacing-label-sm)] nx:[padding-inline:10px] nx:has-[[data-slot=button-loading-label]>:is(svg,[data-slot=button-end-icon]):last-child]:[padding-inline-end:8px]',
        default:
          'nx:[min-height:max(var(--nx-control-height-md),calc(1lh+8px))] nx:[font:var(--nx-typography-font-label)] nx:[letter-spacing:var(--nx-typography-letterspacing-label)] nx:[padding-inline:12px] nx:has-[[data-slot=button-loading-label]>:is(svg,[data-slot=button-end-icon]):last-child]:[padding-inline-end:10px]',
        lg: 'nx:[min-height:max(var(--nx-control-height-lg),calc(1lh+8px))] nx:[font:var(--nx-typography-font-label-lg)] nx:[letter-spacing:var(--nx-typography-letterspacing-label-lg)] nx:[padding-inline:16px] nx:has-[[data-slot=button-loading-label]>:is(svg,[data-slot=button-end-icon]):last-child]:[padding-inline-end:14px]',
        'icon-sm':
          'nx:[min-height:max(var(--nx-control-height-sm),calc(1lh+8px))] nx:[width:max(var(--nx-control-height-sm),calc(1lh+8px))] nx:[font:var(--nx-typography-font-label-sm)] nx:[padding-inline:0px]',
        icon: 'nx:[min-height:max(var(--nx-control-height-md),calc(1lh+8px))] nx:[width:max(var(--nx-control-height-md),calc(1lh+8px))] nx:[font:var(--nx-typography-font-label)] nx:[padding-inline:0px]',
        'icon-lg':
          'nx:[min-height:max(var(--nx-control-height-lg),calc(1lh+8px))] nx:[width:max(var(--nx-control-height-lg),calc(1lh+8px))] nx:[font:var(--nx-typography-font-label-lg)] nx:[padding-inline:0px]',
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
   * The `loading` pending mark and icon slots then don't render.
   */
  asChild?: boolean;

  /**
   * Marks the button busy and blocks activation, and shows a pending mark in
   * place of its content. It is not natively disabled, so a focused button
   * keeps focus and its place in the tab order.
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
 * the state duration it turns to opacity 0 as the pending mark shows over it.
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
 * A non-button child ignores `disabled`, so Button sets `aria-disabled` and removes it from the tab order.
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
    disabled || loading || ariaDisabled === true || ariaDisabled === 'true';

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
    // next, such as the Close of the dialog this button opened.
    if (event.key === 'Enter' && event.repeat) event.preventDefault();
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
    'aria-disabled': disabled || loading || ariaDisabled || undefined,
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
