'use client';

import * as React from 'react';

import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/cn.ts';
import { Button, type ButtonProps } from '../button/button.tsx';
import { type InputProps, inputVariants } from '../input/input.tsx';

// The group is the field box and takes Input's variant classes. It reads the
// size from its text control and sets the field height, text inset and glyph
// size from it.
const inputGroupVariants = cva(
  'nx:flex nx:flex-wrap nx:items-center nx:[gap:var(--nx-control-gap)] nx:[--nx-field-glyph:var(--nx-icon-size-md)] nx:has-[>[data-slot=input-group-control][data-size=sm]]:[--nx-field-height:var(--nx-control-height-sm)] nx:has-[>[data-slot=input-group-control][data-size=sm]]:[--nx-field-inset:var(--nx-control-inset-sm)] nx:has-[>[data-slot=input-group-control][data-size=sm]]:[--nx-field-glyph:var(--nx-icon-size-sm)] nx:has-[>[data-slot=input-group-control][data-size=lg]]:[--nx-field-height:var(--nx-control-height-lg)] nx:has-[>[data-slot=input-group-control][data-size=lg]]:[--nx-field-inset:var(--nx-control-inset-lg)] nx:has-[>[data-slot=input-group-control][data-size=lg]]:[--nx-field-glyph:var(--nx-icon-size-lg)]'
);
type InputGroupProps = React.ComponentProps<'div'> & {
  /**
   * The field's look, as on Input. `mono` sets the typed value in the code
   * font. Addon text keeps the body font.
   */
  variant?: InputProps['variant'];
};
/** One field box. Its text control owns disabled, read-only and invalid semantics, and the box shows them. */
function InputGroup({
  className,
  variant = 'bordered',
  ...props
}: InputGroupProps) {
  return (
    <div
      data-slot="input-group"
      data-variant={variant}
      role="group"
      className={cn(
        inputVariants({ variant }),
        inputGroupVariants(),
        className
      )}
      {...props}
    />
  );
}

// A glyph or text prefix sits at the field's text inset. An action is pulled
// out of the inset to sit the action inset from the field's inner edge. An end
// addon that wraps to its own row stays at the end.
const inputGroupAddonVariants = cva(
  'nx:flex nx:shrink-0 nx:items-center nx:self-stretch nx:[gap:var(--nx-control-gap)] nx:[font:var(--nx-typography-font-body)] nx:[color:var(--nx-field-text-subtle)] nx:[&_svg]:size-[var(--nx-field-glyph)] nx:[&_svg]:shrink-0',
  {
    variants: {
      align: {
        'inline-start':
          'nx:order-first nx:has-[>[data-slot=input-group-button]:first-child]:[margin-inline-start:calc(var(--nx-field-action-inset)_-_var(--nx-field-inset))]',
        'inline-end':
          'nx:order-last nx:[margin-inline-start:auto] nx:has-[>[data-slot=input-group-button]:last-child]:[margin-inline-end:calc(var(--nx-field-action-inset)_-_var(--nx-field-inset))]',
        'block-start':
          'nx:order-first nx:basis-full nx:[padding-block-start:var(--nx-spacing-3)]',
        'block-end':
          'nx:order-last nx:basis-full nx:[padding-block-end:var(--nx-spacing-3)]',
      },
    },
    defaultVariants: { align: 'inline-start' },
  }
);
type InputGroupAddonProps = React.ComponentProps<'div'> &
  VariantProps<typeof inputGroupAddonVariants>;
function InputGroupAddon({
  className,
  align = 'inline-start',
  ...props
}: InputGroupAddonProps) {
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      {...props}
    />
  );
}

// The action fills the field inside its edge, less the action inset above and
// below. The label is centered, so it needs no block padding.
const inputGroupButtonVariants = cva(
  'nx:self-stretch nx:[margin-block:var(--nx-field-action-inset)] nx:[padding-block:0px] nx:[min-height:calc(var(--nx-field-height)_-_2*var(--nx-borderwidth-default)_-_2*var(--nx-field-action-inset))] nx:[&_svg]:size-[var(--nx-field-glyph)]',
  {
    variants: {
      size: {
        xs: 'nx:[padding-inline:var(--nx-control-inset-sm)]',
        sm: 'nx:[padding-inline:var(--nx-control-inset-sm)]',
        'icon-xs':
          'nx:[width:calc(var(--nx-field-height)_-_2*var(--nx-borderwidth-default)_-_2*var(--nx-field-action-inset))] nx:[padding-inline:0px]',
        'icon-sm':
          'nx:[width:calc(var(--nx-field-height)_-_2*var(--nx-borderwidth-default)_-_2*var(--nx-field-action-inset))] nx:[padding-inline:0px]',
      },
    },
    defaultVariants: { size: 'xs' },
  }
);
type InputGroupButtonProps = Omit<ButtonProps, 'size'> & {
  size?: NonNullable<VariantProps<typeof inputGroupButtonVariants>['size']>;
};
/** A named action inside the field. It is a Button, with Button's variants and focus outline. */
function InputGroupButton({
  className,
  size = 'xs',
  ...props
}: InputGroupButtonProps) {
  return (
    <Button
      data-slot="input-group-button"
      data-size={size}
      size={size.startsWith('icon') ? 'icon' : 'sm'}
      className={cn(inputGroupButtonVariants({ size }), className)}
      {...props}
    />
  );
}

const textClasses =
  'nx:flex nx:items-center nx:[gap:var(--nx-control-gap)] nx:[overflow-wrap:anywhere]';

type InputGroupTextProps = React.ComponentProps<'span'>;
function InputGroupText({ className, ...props }: InputGroupTextProps) {
  return (
    <span
      data-slot="input-group-text"
      className={cn(textClasses, className)}
      {...props}
    />
  );
}

// A text control draws no box of its own: it inherits the group's type, text
// color, cursor and field variables, so the group's state paints it.
const controlClasses =
  'nx:field-input nx:[min-width:0] nx:[margin:0] nx:[border:0] nx:[background:transparent] nx:[color:inherit] nx:[font:inherit] nx:[cursor:inherit]';

// The input fills the field's height inside its edge. It keeps a 6rem (96px)
// basis, so a prefix and an action that would leave it less wrap the action to
// a second row inside the field.
const inputClasses =
  'nx:[flex:1_1_6rem] nx:[padding:0] nx:[min-height:calc(max(var(--nx-field-height),calc(1lh_+_2*var(--nx-spacing-2)))_-_2*var(--nx-borderwidth-default))]';

const textareaClasses =
  'nx:basis-full nx:[padding:var(--nx-spacing-3)_0] nx:resize-y';

type InputGroupInputProps = Omit<InputProps, 'variant'>;
/** The group's text control. Its `size` sizes the group, and the group sets the variant. */
function InputGroupInput({
  className,
  size = 'default',
  ...props
}: InputGroupInputProps) {
  return (
    <input
      data-slot="input-group-control"
      data-size={size}
      className={cn(controlClasses, inputClasses, className)}
      {...props}
    />
  );
}

type InputGroupTextareaProps = React.ComponentProps<'textarea'>;
/** The group's multiline text control, at the default size. */
function InputGroupTextarea({ className, ...props }: InputGroupTextareaProps) {
  return (
    <textarea
      data-slot="input-group-control"
      data-size="default"
      className={cn(controlClasses, textareaClasses, className)}
      {...props}
    />
  );
}

export {
  InputGroup,
  InputGroupAddon,
  type InputGroupAddonProps,
  inputGroupAddonVariants,
  InputGroupButton,
  type InputGroupButtonProps,
  inputGroupButtonVariants,
  InputGroupInput,
  type InputGroupInputProps,
  type InputGroupProps,
  InputGroupText,
  InputGroupTextarea,
  type InputGroupTextareaProps,
  type InputGroupTextProps,
  inputGroupVariants,
};
