'use client';

import * as React from 'react';

import { cva } from 'class-variance-authority';

import { cn } from '../../lib/cn.ts';

// The field box, which InputGroup shares. Field text keeps 16/24px under a
// smaller text-size preference, so a phone does not zoom in on focus. Larger,
// it follows the preference.
const inputVariants = cva('nx:field', {
  variants: {
    variant: {
      bordered:
        'nx:[font:var(--nx-typography-font-field)] nx:[--nx-field-fill:var(--nx-color-control-background)] nx:[--nx-field-edge:var(--nx-color-control-border)]',
      borderless:
        'nx:[font:var(--nx-typography-font-field)] nx:[--nx-field-fill:var(--nx-color-control-background)] nx:[--nx-field-edge:transparent]',
      ghost:
        'nx:[font:var(--nx-typography-font-field)] nx:[--nx-field-fill:transparent] nx:[--nx-field-edge:transparent]',
      mono: 'nx:[font:var(--nx-typography-font-field-code)] nx:[--nx-field-fill:var(--nx-color-control-background)] nx:[--nx-field-edge:var(--nx-color-control-border)]',
    },
    size: {
      sm: 'nx:[--nx-field-height:var(--nx-control-height-sm)] nx:[--nx-field-inset:var(--nx-control-inset-sm)]',
      default:
        'nx:[--nx-field-height:var(--nx-control-height-md)] nx:[--nx-field-inset:var(--nx-control-inset-md)]',
      lg: 'nx:[--nx-field-height:var(--nx-control-height-lg)] nx:[--nx-field-inset:var(--nx-control-inset-lg)]',
    },
  },
  defaultVariants: { variant: 'bordered', size: 'default' },
});

// The text control's placeholder, autofill and outline. Input is its own
// control, so it takes these as well as the box.
const inputControlClasses = 'nx:field-input';

// A mono value is an ID or a reference, not prose, so the browser must not
// mark, capitalize or correct it. Spread before the caller's props, so theirs
// win.
const inputMonoProps = {
  spellCheck: false,
  autoCapitalize: 'none',
  autoCorrect: 'off',
} as const;

/** A held Enter repeats its keydown. Only the first press submits the form. */
function preventRepeatedEnter(event: React.KeyboardEvent<HTMLInputElement>) {
  if (event.key === 'Enter' && event.repeat) event.preventDefault();
}

type InputProps = Omit<React.ComponentProps<'input'>, 'size'> & {
  /**
   * `borderless` drops the edge, `ghost` also drops the fill. `mono` sets the
   * value and placeholder in the code font, for technical text such as IDs,
   * and turns off spellcheck, autocapitalize and autocorrect unless you set
   * them.
   */
  variant?: 'bordered' | 'borderless' | 'ghost' | 'mono';
  size?: 'sm' | 'default' | 'lg';
};

/** A one-line field. A held Enter submits its form once. */
function Input({
  className,
  type,
  variant = 'bordered',
  size = 'default',
  onKeyDown,
  ...props
}: InputProps) {
  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    preventRepeatedEnter(event);
    onKeyDown?.(event);
  }

  return (
    <input
      type={type}
      data-slot="input"
      data-variant={variant}
      data-size={size}
      className={cn(
        inputVariants({ variant, size }),
        inputControlClasses,
        className
      )}
      {...(variant === 'mono' ? inputMonoProps : undefined)}
      {...props}
      onKeyDown={handleKeyDown}
    />
  );
}

export {
  Input,
  inputMonoProps,
  type InputProps,
  inputVariants,
  preventRepeatedEnter,
};
