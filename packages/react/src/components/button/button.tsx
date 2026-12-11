'use client';

import * as React from 'react';

import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/utils';
import { activeLook } from '../../looks/active-look';
import { ButtonGroupSizeContext } from '../button-group/button-group-context';

import type { ButtonVisualRecipe } from './button.recipe';
import { ButtonVisualContext } from './button-visual-context';

const buttonVariants = cva(activeLook.button.parts.root, {
  variants: {
    variant: activeLook.button.variants,
    size: activeLook.button.sizes,
  },
  defaultVariants: { variant: 'default', size: 'default' },
});

type ButtonSize = NonNullable<VariantProps<typeof buttonVariants>['size']>;

function isIconButtonSize(size: ButtonSize) {
  return size === 'icon-sm' || size === 'icon' || size === 'icon-lg';
}

interface ButtonProps
  extends React.ComponentProps<'button'>, VariantProps<typeof buttonVariants> {
  /**
   * Renders the child, such as an `<a>`, with button styles.
   * The `loading` pending mark and icon slots then don't render.
   */
  asChild?: boolean;

  /**
   * Disables the button and shows a pending mark in place of its content.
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
  className,
}: {
  className: string;
  position: 'start' | 'end';
  children: React.ReactNode;
}) {
  if (!hasIconSlot(children)) return null;
  return (
    <span
      aria-hidden="true"
      data-slot={`button-${position}-icon`}
      className={className}
    >
      {children}
    </span>
  );
}

/** The retained label names the button while its visual recipe hides it. */
function ButtonContent({
  loading,
  startIcon,
  endIcon,
  children,
  visuals,
}: {
  loading: boolean;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  children: React.ReactNode;
  visuals: ButtonVisualRecipe;
}) {
  const parts = visuals.parts;
  const label =
    typeof children === 'string' ? (
      <span data-slot="button-label" className={parts.label}>
        {children}
      </span>
    ) : (
      children
    );
  return (
    <span data-slot="button-loading-content" className={parts.loadingContent}>
      <span data-slot="button-loading-label" className={parts.loadingLabel}>
        <ButtonIcon position="start" className={parts.startIcon}>
          {startIcon}
        </ButtonIcon>
        {label}
        <ButtonIcon position="end" className={parts.endIcon}>
          {endIcon}
        </ButtonIcon>
      </span>
      {loading && (
        <span
          aria-hidden="true"
          data-slot="button-loading-indicator"
          className={parts.loadingIndicator}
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
  size,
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
  // Inherit the enclosing ButtonGroup's size when no explicit size is set, so a
  // Button nested inside a trigger wrapper (a split button) still picks it up.
  const visuals = React.useContext(ButtonVisualContext);
  const groupSize = React.useContext(ButtonGroupSizeContext);
  const semanticSize = size ?? groupSize ?? 'default';
  const isDisabled = disabled || loading;
  const iconOnly = isIconButtonSize(semanticSize);
  const blocked =
    isDisabled || ariaDisabled === true || ariaDisabled === 'true';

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
    onKeyDownCapture?.(event);
  }

  const semanticVariant = variant ?? 'default';
  const sharedProps = {
    'data-slot': 'button',
    'data-variant': variant,
    'data-size': semanticSize,
    'data-icon-only': iconOnly || undefined,
    'data-loading': loading || undefined,
    'data-end-icon': hasIconSlot(endIcon) || undefined,
    className: cn(
      visuals.parts.root,
      visuals.variants[semanticVariant],
      visuals.sizes[semanticSize],
      className
    ),
    'aria-busy': loading || ariaBusy || undefined,
    'aria-disabled': isDisabled || ariaDisabled || undefined,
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
      disabled={isDisabled}
      tabIndex={tabIndex}
    >
      <ButtonContent
        visuals={visuals}
        loading={loading}
        startIcon={startIcon}
        endIcon={endIcon}
      >
        {children}
      </ButtonContent>
    </button>
  );
}

export { Button, type ButtonProps, buttonVariants };
