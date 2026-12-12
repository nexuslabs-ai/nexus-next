'use client';

import * as React from 'react';

import { cva } from 'class-variance-authority';

import { cn } from '../../lib/cn.ts';

const inputVariants = cva('nx:field nx:field-input', {
  variants: {
    size: {
      sm: 'nx:[--nx-field-height:var(--nx-control-height-sm)] nx:[--nx-field-inset:var(--nx-control-inset-sm)] nx:[font:var(--nx-typography-font-caption)]',
      default:
        'nx:[--nx-field-height:var(--nx-control-height-md)] nx:[--nx-field-inset:var(--nx-control-inset-md)] nx:[font:var(--nx-typography-font-body-sm)]',
      lg: 'nx:[--nx-field-height:var(--nx-control-height-lg)] nx:[--nx-field-inset:var(--nx-control-inset-lg)] nx:[font:var(--nx-typography-font-body)]',
    },
  },
  defaultVariants: { size: 'default' },
});

// Replaces the size's sans font. `cn` keeps the later of the two.
const monoClasses = {
  sm: 'nx:[font:var(--nx-typography-font-code-sm)]',
  default: 'nx:[font:var(--nx-typography-font-code)]',
  lg: 'nx:[font:var(--nx-typography-font-code)]',
};

type InputProps = Omit<React.ComponentProps<'input'>, 'size'> & {
  size?: 'sm' | 'default' | 'lg';

  /** Sets the value in mono for technical text, such as IDs. The value stays as typed. */
  mono?: boolean;
};

function Input({
  className,
  type,
  size = 'default',
  mono = false,
  ...props
}: InputProps) {
  return (
    <input
      type={type}
      data-slot="input"
      data-size={size}
      data-mono={mono || undefined}
      className={cn(
        inputVariants({ size }),
        mono && monoClasses[size],
        className
      )}
      {...props}
    />
  );
}

export { Input, type InputProps, inputVariants };
