'use client';

import * as React from 'react';

import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/cn.ts';
import { Button, type ButtonProps } from '../button/button.tsx';
import { Input, type InputProps } from '../input/input.tsx';

type InputGroupVariant = NonNullable<InputProps['variant']>;
type InputGroupSize = NonNullable<InputProps['size']>;

// The group's own variant and size reach its input through context.
const InputGroupContext = React.createContext<{
  variant: InputGroupVariant;
  size: InputGroupSize;
}>({ variant: 'bordered', size: 'default' });

// The group is the one painted box, so the inner input paints none. Its
// border, fill and outline are removed, and its fill slot inherits the
// group's so autofill paint follows the group's state. The input floors at
// the field's inner height and keeps 96px, so a long prefix wraps to its own
// row before the input shrinks.
const controlClasses =
  'nx:[flex:1_1_96px]! nx:[min-width:96px]! nx:[width:auto]! nx:[border:0]! nx:[padding:0]! nx:[background:transparent]! nx:[outline:none]! nx:[--nx-field-fill:inherit]! nx:[min-height:calc(max(var(--nx-field-height),1lh+8px)-2*var(--nx-borderwidth-default))]!';

// The first line of a textarea centres in a field-height row, like an input.
const textareaClasses =
  'nx:field-input nx:[flex:1_1_96px] nx:[min-width:96px] nx:[min-height:64px] nx:[margin:0] nx:[padding-inline:0] nx:[padding-block:calc((var(--nx-field-height)-2*var(--nx-borderwidth-default)-1lh)/2)] nx:[border:0] nx:[background:transparent] nx:[color:inherit] nx:[font:inherit] nx:[cursor:inherit] nx:resize-y';

const inputGroupVariants = cva(
  'nx:field nx:flex nx:flex-wrap nx:items-center nx:[column-gap:8px] nx:[&_svg]:shrink-0',
  {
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
        sm: 'nx:[--nx-field-height:var(--nx-control-height-sm)] nx:[--nx-field-inset:var(--nx-control-inset-sm)] nx:[--nx-field-glyph:var(--nx-icon-size-sm)]',
        default:
          'nx:[--nx-field-height:var(--nx-control-height-md)] nx:[--nx-field-inset:var(--nx-control-inset-md)] nx:[--nx-field-glyph:var(--nx-icon-size-md)]',
        lg: 'nx:[--nx-field-height:var(--nx-control-height-lg)] nx:[--nx-field-inset:var(--nx-control-inset-lg)] nx:[--nx-field-glyph:var(--nx-icon-size-lg)]',
      },
    },
    defaultVariants: { variant: 'bordered', size: 'default' },
  }
);

type InputGroupProps = Omit<React.ComponentProps<'div'>, 'size'> & {
  variant?: InputGroupVariant;
  size?: InputGroupSize;
};

/** One visible field box. Native controls own disabled, read-only and invalid semantics. */
function InputGroup({
  className,
  variant = 'bordered',
  size = 'default',
  ...props
}: InputGroupProps) {
  return (
    <InputGroupContext value={{ variant, size }}>
      <div
        data-slot="input-group"
        data-variant={variant}
        data-size={size}
        role="group"
        className={cn(inputGroupVariants({ variant, size }), className)}
        {...props}
      />
    </InputGroupContext>
  );
}

// Inline addons are as tall as one field row and sit at the top, so an icon
// stays on a textarea's first line. A Button at an end sits
// `--nx-input-group-inset` from the shell, pulled out of the group's padding.
const inputGroupAddonVariants = cva(
  'nx:flex nx:[flex:0_1_auto] nx:items-center nx:[gap:8px] nx:[overflow-wrap:anywhere] nx:[font:inherit] nx:[color:var(--nx-color-muted-foreground)] nx:[&>svg]:[width:var(--nx-field-glyph)] nx:[&>svg]:[height:var(--nx-field-glyph)] nx:[&>kbd]:[font:inherit] nx:[&>kbd]:[padding-inline:4px] nx:[&>kbd]:[border-radius:var(--nx-radius-control)] nx:[&>kbd]:[border:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)]',
  {
    variants: {
      align: {
        'inline-start':
          'nx:order-first nx:self-start nx:[min-height:calc(var(--nx-field-height)-2*var(--nx-borderwidth-default))] nx:has-[>[data-slot=input-group-button]:first-child]:[margin-inline-start:calc(var(--nx-input-group-inset)-var(--nx-field-inset)-var(--nx-borderwidth-default))]',
        'inline-end':
          'nx:order-last nx:self-start nx:[min-height:calc(var(--nx-field-height)-2*var(--nx-borderwidth-default))] nx:has-[>[data-slot=input-group-button]:last-child]:[margin-inline-end:calc(var(--nx-input-group-inset)-var(--nx-field-inset)-var(--nx-borderwidth-default))]',
        'block-start':
          'nx:order-first nx:basis-full nx:[padding-block-start:8px]',
        'block-end': 'nx:order-last nx:basis-full nx:[padding-block-end:8px]',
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
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      {...props}
    />
  );
}

// A ghost Button with the group's inset on every side. It never takes the
// icon sizes, so it has no `hit-area` that would reach past the shell.
const inputGroupButtonVariants = cva(
  'nx:[min-height:calc(var(--nx-field-height)-2*var(--nx-input-group-inset))]! nx:[padding-block:0px]!',
  {
    variants: {
      size: {
        default: '',
        icon: 'nx:[width:calc(var(--nx-field-height)-2*var(--nx-input-group-inset))] nx:[padding-inline:0px]!',
      },
    },
    defaultVariants: { size: 'default' },
  }
);
type InputGroupButtonProps = Omit<ButtonProps, 'size'> &
  VariantProps<typeof inputGroupButtonVariants>;
function InputGroupButton({
  className,
  variant = 'ghost',
  size = 'default',
  ...props
}: InputGroupButtonProps) {
  return (
    <Button
      data-slot="input-group-button"
      data-size={size}
      size="sm"
      variant={variant}
      className={cn(inputGroupButtonVariants({ size }), className)}
      {...props}
    />
  );
}

type InputGroupTextProps = React.ComponentProps<'span'>;
function InputGroupText({ className, ...props }: InputGroupTextProps) {
  return (
    <span
      data-slot="input-group-text"
      className={cn('nx:flex nx:items-center nx:[gap:8px]', className)}
      {...props}
    />
  );
}

type InputGroupInputProps = Omit<InputProps, 'variant' | 'size'>;
/** The group's text control. It takes `variant` and `size` from its InputGroup. */
function InputGroupInput({ className, ...props }: InputGroupInputProps) {
  const { variant, size } = React.useContext(InputGroupContext);
  return (
    <Input
      variant={variant}
      size={size}
      className={cn(controlClasses, className)}
      {...props}
      data-slot="input-group-control"
    />
  );
}

type InputGroupTextareaProps = React.ComponentProps<'textarea'>;
/** A multiline control for the group. It follows the group's variant. */
function InputGroupTextarea({ className, ...props }: InputGroupTextareaProps) {
  const { variant, size } = React.useContext(InputGroupContext);
  return (
    <textarea
      data-slot="input-group-control"
      data-variant={variant}
      data-size={size}
      className={cn(textareaClasses, className)}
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
