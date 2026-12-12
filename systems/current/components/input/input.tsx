'use client';

import * as React from 'react';

import { cva } from 'class-variance-authority';

import { cn } from '../../lib/cn.ts';

const inputVariants = cva('nx:field nx:field-input', {
  variants: {
    variant: {
      bordered:
        'nx:[font:var(--nx-typography-font-body)] nx:[--nx-field-fill:var(--nx-color-control-background)] nx:[--nx-field-edge:var(--nx-color-control-border)]',
      borderless:
        'nx:[font:var(--nx-typography-font-body)] nx:[--nx-field-fill:var(--nx-color-control-background)] nx:[--nx-field-edge:transparent]',
      ghost:
        'nx:[font:var(--nx-typography-font-body)] nx:[--nx-field-fill:transparent] nx:[--nx-field-edge:transparent]',
      mono: 'nx:[font:var(--nx-typography-font-code)] nx:[--nx-field-fill:var(--nx-color-control-background)] nx:[--nx-field-edge:var(--nx-color-control-border)]',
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

type InputProps = Omit<React.ComponentProps<'input'>, 'size'> & {
  /**
   * `borderless` drops the edge, `ghost` also drops the fill. `mono` sets the
   * value and placeholder in the code font, for technical text such as IDs.
   */
  variant?: 'bordered' | 'borderless' | 'ghost' | 'mono';
  size?: 'sm' | 'default' | 'lg';
};

function Input({
  className,
  type,
  variant = 'bordered',
  size = 'default',
  ...props
}: InputProps) {
  return (
    <input
      type={type}
      data-slot="input"
      data-variant={variant}
      data-size={size}
      className={cn(inputVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Input, type InputProps, inputVariants };
