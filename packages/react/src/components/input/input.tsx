'use client';

import * as React from 'react';

import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/utils';
import { activeLook } from '../../looks/active-look';

import { InputVisualContext } from './input-visual-context';

const inputVariants = cva(activeLook.input.parts.root, {
  variants: {
    size: activeLook.input.sizes,
    variant: activeLook.input.variants,
  },
  defaultVariants: { size: 'default', variant: 'bordered' },
});
type InputProps = Omit<React.ComponentProps<'input'>, 'size'> &
  VariantProps<typeof inputVariants> & {
    /** Technical value in mono, as written; does not change the native input. */
    mono?: boolean;
  };

/** Native editing, naming, form submission and ref forwarding with selected visuals. */
function Input({
  className,
  type,
  size = 'default',
  variant = 'bordered',
  mono = false,
  ...props
}: InputProps) {
  const visual = React.useContext(InputVisualContext);
  const resolvedSize = size ?? 'default';
  const resolvedVariant = variant ?? 'bordered';
  return (
    <input
      type={type}
      data-slot="input"
      data-size={resolvedSize}
      data-variant={resolvedVariant}
      data-mono={mono || undefined}
      className={cn(
        visual.parts.root,
        visual.sizes[resolvedSize],
        visual.variants[resolvedVariant],
        mono && visual.mono[resolvedSize],
        className
      )}
      {...props}
    />
  );
}
export { Input, type InputProps, inputVariants };
