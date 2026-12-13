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
const inputMonoClasses = {
  sm: 'nx:[font:var(--nx-typography-font-code-sm)]',
  default: 'nx:[font:var(--nx-typography-font-code)]',
  lg: 'nx:[font:var(--nx-typography-font-code)]',
};

// A mono value is technical text, such as an ID, not prose, so the browser
// must not mark, capitalize or correct it. Spread before the caller's props,
// so theirs win.
const inputMonoProps = {
  spellCheck: false,
  autoCapitalize: 'none',
  autoCorrect: 'off',
} as const;

type InputProps = Omit<React.ComponentProps<'input'>, 'size'> & {
  size?: 'sm' | 'default' | 'lg';

  /**
   * Sets the value in mono for technical text, such as IDs. The value stays as
   * typed: spellcheck, autocapitalize and autocorrect are off unless you set
   * them.
   */
  mono?: boolean;
};

function Input({
  className,
  type,
  size = 'default',
  mono = false,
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
      className={cn(
        inputVariants({ size }),
        mono && inputMonoClasses[size],
        className
      )}
      {...(mono ? inputMonoProps : undefined)}
      {...props}
      onKeyDown={submitOnce}
    />
  );
}

export {
  Input,
  inputMonoClasses,
  inputMonoProps,
  type InputProps,
  inputVariants,
};
