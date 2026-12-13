'use client';

import * as React from 'react';

import { cva } from 'class-variance-authority';

import { cn } from '../../lib/cn.ts';

const inputVariants = cva(
  'nx:field nx:field-input nx:[--nx-field-edge:var(--nx-color-control-border)] nx:[--nx-field-fill:var(--nx-color-control-background)]',
  {
    variants: {
      size: {
        sm: 'nx:[min-height:max(var(--nx-control-height-sm),calc(1lh+8px))] nx:[font-size:calc(var(--nx-typography-size-sm)*var(--nx-ui-scale))] nx:[line-height:calc(20px*var(--nx-ui-scale))]',
        default:
          'nx:[min-height:max(var(--nx-control-height-md),calc(1lh+8px))] nx:[font-size:calc(var(--nx-typography-size-sm)*var(--nx-ui-scale))] nx:[line-height:calc(20px*var(--nx-ui-scale))]',
        lg: 'nx:[min-height:max(var(--nx-control-height-lg),calc(1lh+8px))] nx:[font-size:calc(var(--nx-typography-size-base)*var(--nx-ui-scale))] nx:[line-height:calc(24px*var(--nx-ui-scale))]',
      },
    },
    defaultVariants: { size: 'default' },
  }
);

type InputProps = Omit<React.ComponentProps<'input'>, 'size'> & {
  size?: 'sm' | 'default' | 'lg';
};

function Input({
  className,
  type,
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
      data-size={size}
      className={cn(inputVariants({ size }), className)}
      {...props}
      onKeyDown={submitOnce}
    />
  );
}

export { Input, type InputProps, inputVariants };
