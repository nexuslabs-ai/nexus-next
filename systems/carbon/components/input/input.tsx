'use client';

import * as React from 'react';

import { cva } from 'class-variance-authority';

import { cn } from '../../lib/cn.ts';

const fileClasses =
  'nx:file:[margin-inline-end:8px] nx:file:border-0 nx:file:bg-transparent nx:file:p-0 nx:file:[font:inherit] nx:file:text-inherit';

const inputVariants = cva(`nx:field nx:field-input ${fileClasses}`, {
  variants: {
    variant: {
      bordered: 'nx:[font:var(--nx-typography-font-field)]',
      borderless:
        'nx:[font:var(--nx-typography-font-field)] nx:[--nx-field-edge:transparent] nx:[--nx-field-edge-focus:transparent]',
      ghost:
        'nx:[font:var(--nx-typography-font-field)] nx:[--nx-field-edge:transparent] nx:[--nx-field-edge-focus:transparent] nx:[--nx-field-fill:transparent]',
      mono: 'nx:[font:var(--nx-typography-font-field-mono)]',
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

// A mono field holds identifiers, so the browser's text help stays off.
const monoTextProps = {
  spellCheck: false,
  autoCapitalize: 'off',
  autoCorrect: 'off',
} as const;

type InputProps = Omit<React.ComponentProps<'input'>, 'size'> & {
  variant?: 'bordered' | 'borderless' | 'ghost' | 'mono';
  size?: 'sm' | 'default' | 'lg';
};

function Input({
  className,
  type,
  variant = 'bordered',
  size = 'default',
  onKeyDown,
  ...props
}: InputProps) {
  // A held Enter submits the form once. Its repeats would submit it again.
  function submitOnce(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter' && event.repeat) event.preventDefault();
    onKeyDown?.(event);
  }

  return (
    <input
      type={type}
      data-slot="input"
      data-variant={variant}
      data-size={size}
      className={cn(inputVariants({ variant, size }), className)}
      onKeyDown={submitOnce}
      {...(variant === 'mono' && monoTextProps)}
      {...props}
    />
  );
}

export { Input, type InputProps, inputVariants, monoTextProps };
