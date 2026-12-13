'use client';

import * as React from 'react';

import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/cn.ts';

const partClasses = {
  icon: 'nx:inline-flex nx:shrink-0 nx:[&_svg]:[width:16px] nx:[&_svg]:[height:16px] nx:[&_svg]:pointer-events-none',
  loadingContent:
    'nx:relative nx:z-[1] nx:grid nx:[min-width:0] nx:place-items-center',
  loadingLabel:
    'nx:col-start-1 nx:row-start-1 nx:inline-flex nx:max-w-full nx:[min-width:0] nx:items-center nx:justify-center nx:[gap:8px] nx:group-data-[loading]/button:pending-label',
  loadingIndicator: 'nx:spinner nx:absolute',
};

const glowClasses = 'nx:glow nx:glow-before nx:glow-state';

const buttonVariants = cva('nx:button-base nx:group/button', {
  variants: {
    variant: {
      default: `${glowClasses} nx:[--nx-glow-from:var(--nx-color-primary-glow-from)] nx:[--nx-glow-to:var(--nx-color-primary-glow-to)] nx:[--nx-glow-edge:var(--nx-color-primary-glow-edge)] nx:[--nx-glow-bloom:var(--nx-color-primary-glow-bloom)] nx:[--nx-glow-cast:var(--nx-color-primary-glow-cast)] nx:[--nx-glow-from-lit:var(--nx-color-primary-glow-from-lit)] nx:[--nx-glow-to-lit:var(--nx-color-primary-glow-to-lit)] nx:[--nx-glow-edge-lit:var(--nx-color-primary-glow-edge-lit)] nx:[--nx-glow-bloom-lit:var(--nx-color-primary-glow-bloom-lit)] nx:[--nx-glow-press-from:var(--nx-color-primary-glow-from-press)] nx:[--nx-glow-press-to:var(--nx-color-primary-glow-to-press)] nx:[--nx-glow-light:var(--nx-glow-light-primary)] nx:[background-color:var(--nx-color-primary-background)] nx:[color:var(--nx-color-primary-foreground)]`,
      secondary:
        'nx:[background:var(--nx-color-secondary-background)] nx:[color:var(--nx-color-foreground)] nx:hover:enabled:not-aria-disabled:[background:var(--nx-color-secondary-background-hover)]',
      ghost:
        'nx:[background:transparent] nx:[color:var(--nx-color-foreground)] nx:hover:enabled:not-aria-disabled:[background:var(--nx-color-secondary-background)]',
      outline:
        'nx:[border:1px_solid_var(--nx-color-border-default)] nx:[background:transparent] nx:[color:var(--nx-color-foreground)] nx:hover:enabled:not-aria-disabled:[background:var(--nx-color-container)]',
      destructive: `${glowClasses} nx:[--nx-glow-from:var(--nx-color-error-glow-from)] nx:[--nx-glow-to:var(--nx-color-error-glow-to)] nx:[--nx-glow-edge:var(--nx-color-error-glow-edge)] nx:[--nx-glow-bloom:var(--nx-color-error-glow-bloom)] nx:[--nx-glow-cast:var(--nx-color-error-glow-cast)] nx:[--nx-glow-from-lit:var(--nx-color-error-glow-from-lit)] nx:[--nx-glow-to-lit:var(--nx-color-error-glow-to-lit)] nx:[--nx-glow-edge-lit:var(--nx-color-error-glow-edge-lit)] nx:[--nx-glow-bloom-lit:var(--nx-color-error-glow-bloom-lit)] nx:[--nx-glow-press-from:var(--nx-color-error-glow-from-press)] nx:[--nx-glow-press-to:var(--nx-color-error-glow-to-press)] nx:[--nx-glow-light:var(--nx-glow-light-error)] nx:[background-color:var(--nx-color-error-background)] nx:[color:var(--nx-color-error-foreground)]`,
      link: 'nx:[background:transparent] nx:[color:var(--nx-color-foreground)] nx:[border-radius:var(--nx-radius-sm)] nx:[padding-inline:0]! nx:[height:auto]! nx:[min-height:max(24px,1lh)]! nx:underline-offset-4 nx:hover:enabled:not-aria-disabled:underline',
    },
    size: {
      sm: 'nx:[min-height:max(var(--nx-control-height-sm),calc(1lh+8px))] nx:[font-size:calc(var(--nx-typography-size-sm)*var(--nx-ui-scale))] nx:[line-height:calc(20px*var(--nx-ui-scale))] nx:[padding-inline:12px]',
      default:
        'nx:[min-height:max(var(--nx-control-height-md),calc(1lh+8px))] nx:[font-size:calc(var(--nx-typography-size-sm)*var(--nx-ui-scale))] nx:[line-height:calc(20px*var(--nx-ui-scale))] nx:[padding-inline:16px]',
      lg: 'nx:[min-height:max(var(--nx-control-height-lg),calc(1lh+8px))] nx:[font-size:calc(var(--nx-typography-size-base)*var(--nx-ui-scale))] nx:[line-height:calc(24px*var(--nx-ui-scale))] nx:[padding-inline:24px]',
      'icon-sm':
        'nx:[min-height:max(var(--nx-control-height-sm),calc(1lh+8px))] nx:[font-size:calc(var(--nx-typography-size-sm)*var(--nx-ui-scale))] nx:[line-height:calc(20px*var(--nx-ui-scale))] nx:[padding-inline:0px] nx:[width:max(var(--nx-control-height-sm),calc(1lh+8px))]',
      icon: 'nx:[min-height:max(var(--nx-control-height-md),calc(1lh+8px))] nx:[font-size:calc(var(--nx-typography-size-sm)*var(--nx-ui-scale))] nx:[line-height:calc(20px*var(--nx-ui-scale))] nx:[padding-inline:0px] nx:[width:max(var(--nx-control-height-md),calc(1lh+8px))]',
      'icon-lg':
        'nx:[min-height:max(var(--nx-control-height-lg),calc(1lh+8px))] nx:[font-size:calc(var(--nx-typography-size-base)*var(--nx-ui-scale))] nx:[line-height:calc(24px*var(--nx-ui-scale))] nx:[padding-inline:0px] nx:[width:max(var(--nx-control-height-lg),calc(1lh+8px))]',
    },
  },
  compoundVariants: [
    {
      variant: ['default', 'destructive'],
      size: ['sm', 'icon-sm'],
      class: 'nx:glow-subtle nx:glow-subtle-before',
    },
  ],
  defaultVariants: { variant: 'default', size: 'default' },
});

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
      <span data-slot="button-label">{children}</span>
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
