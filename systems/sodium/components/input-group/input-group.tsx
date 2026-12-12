'use client';

import * as React from 'react';

import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/cn.ts';
import { Button } from '../button/button.tsx';
import { Input, type InputProps } from '../input/input.tsx';

const InputGroupMonoContext = React.createContext(false);

// The group draws the one field box. The inner Input gives up its edge, fill,
// halo and inset. It takes the group's fill, so its autofill paint follows the
// group's state. The group's 1px edge sits outside it, so it is 2px shorter.
const controlClasses =
  'nx:flex-1 nx:[border:0]! nx:[padding:0]! nx:[background:transparent]! nx:[--nx-field-fill:inherit]! nx:[--nx-field-halo:0_0_0_0_transparent]! nx:[min-height:calc(max(var(--nx-field-height),calc(1lh+8px))-2*var(--nx-borderwidth-default))]!';

const textareaClasses =
  'nx:field-input nx:basis-full nx:[min-width:0] nx:[min-height:64px] nx:[margin:0] nx:[padding:12px_0] nx:[border:0] nx:[background:transparent] nx:[color:inherit] nx:[font:inherit] nx:[cursor:inherit] nx:resize-y';

// The group takes its height, inset and glyph size from its text control's
// size. Its font is that control's, so its `1lh + 8px` floor matches it.
const inputGroupVariants = cva(
  'nx:field nx:group/input-group nx:flex nx:flex-wrap nx:items-center nx:[gap:8px] nx:[--nx-field-height:var(--nx-control-height-md)] nx:[--nx-field-inset:var(--nx-control-inset-md)] nx:[--nx-field-glyph:var(--nx-icon-size-md)] nx:has-[>[data-slot=input-group-control][data-size=sm]]:[--nx-field-height:var(--nx-control-height-sm)] nx:has-[>[data-slot=input-group-control][data-size=sm]]:[--nx-field-inset:var(--nx-control-inset-sm)] nx:has-[>[data-slot=input-group-control][data-size=sm]]:[--nx-field-glyph:var(--nx-icon-size-sm)] nx:has-[>[data-slot=input-group-control][data-size=lg]]:[--nx-field-height:var(--nx-control-height-lg)] nx:has-[>[data-slot=input-group-control][data-size=lg]]:[--nx-field-inset:var(--nx-control-inset-lg)]',
  {
    variants: {
      mono: {
        false:
          'nx:[font:var(--nx-typography-font-body-sm)] nx:has-[>[data-slot=input-group-control][data-size=sm]]:[font:var(--nx-typography-font-caption)] nx:has-[>[data-slot=input-group-control][data-size=lg]]:[font:var(--nx-typography-font-body)]',
        true: 'nx:[font:var(--nx-typography-font-code)] nx:has-[>[data-slot=input-group-control][data-size=sm]]:[font:var(--nx-typography-font-code-sm)]',
      },
    },
    defaultVariants: { mono: false },
  }
);
type InputGroupProps = React.ComponentProps<'div'> & {
  /** Sets the value in mono for technical text, such as IDs. The value stays as typed. */
  mono?: boolean;
};
/** One visible field box. Native controls own disabled/readOnly/invalid semantics. */
function InputGroup({ className, mono = false, ...props }: InputGroupProps) {
  return (
    <InputGroupMonoContext value={mono}>
      <div
        data-slot="input-group"
        role="group"
        className={cn(inputGroupVariants({ mono }), className)}
        {...props}
      />
    </InputGroupMonoContext>
  );
}

// An addon's edge part sits at the spec's optical inset from the field edge,
// pulled out of the group's text inset: a glyph at (height - glyph) / 2 - 1px,
// a 20px keycap at (height - 20px) / 2 - 1px, and an action flush with it.
const inputGroupAddonVariants = cva(
  'nx:flex nx:shrink-0 nx:items-center nx:self-stretch nx:[gap:8px] nx:[font:var(--nx-typography-font-label-sm)] nx:[letter-spacing:var(--nx-typography-letterspacing-label-sm)] nx:uppercase nx:[color:var(--nx-field-text-subtle)] nx:group-has-[>[data-slot=input-group-control][data-size=lg]]/input-group:[font:var(--nx-typography-font-label)] nx:group-has-[>[data-slot=input-group-control][data-size=lg]]/input-group:[letter-spacing:var(--nx-typography-letterspacing-label)] nx:[&_svg]:[width:var(--nx-field-glyph)] nx:[&_svg]:[height:var(--nx-field-glyph)] nx:[&_svg]:shrink-0 nx:[&>kbd]:inline-flex nx:[&>kbd]:items-center nx:[&>kbd]:[min-height:20px] nx:[&>kbd]:[padding-inline:4px] nx:[&>kbd]:[border:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)] nx:[&>kbd]:[font:inherit]',
  {
    variants: {
      align: {
        'inline-start':
          'nx:order-first nx:has-[>svg:first-child]:[margin-inline-start:calc((var(--nx-field-height)-var(--nx-field-glyph))/2-var(--nx-borderwidth-default)-var(--nx-field-inset))] nx:has-[>[data-slot=input-group-button]:first-child]:[margin-inline-start:calc(-1*var(--nx-field-inset))]',
        'inline-end':
          'nx:order-last nx:has-[>svg:last-child]:[margin-inline-end:calc((var(--nx-field-height)-var(--nx-field-glyph))/2-var(--nx-borderwidth-default)-var(--nx-field-inset))] nx:has-[>kbd:last-child]:[margin-inline-end:calc((var(--nx-field-height)-20px)/2-var(--nx-borderwidth-default)-var(--nx-field-inset))] nx:has-[>[data-slot=input-group-button]:last-child]:[margin-inline-end:calc(-1*var(--nx-field-inset))]',
        'block-start':
          'nx:order-first nx:basis-full nx:[padding-block-start:12px]',
        'block-end': 'nx:order-last nx:basis-full nx:[padding-block-end:12px]',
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

// A flush cell as tall as the field inside its edge. It takes its addon's type.
const inputGroupButtonVariants = cva(
  'nx:self-stretch nx:[min-height:calc(var(--nx-field-height)-2*var(--nx-borderwidth-default))] nx:[font:inherit] nx:[letter-spacing:inherit] nx:[&_svg]:[width:var(--nx-field-glyph)] nx:[&_svg]:[height:var(--nx-field-glyph)]',
  {
    variants: {
      size: {
        xs: 'nx:[padding-inline:12px]',
        sm: 'nx:[padding-inline:12px]',
        'icon-xs':
          'nx:[width:calc(var(--nx-field-height)-2*var(--nx-borderwidth-default))] nx:[padding-inline:0px]',
        'icon-sm':
          'nx:[width:calc(var(--nx-field-height)-2*var(--nx-borderwidth-default))] nx:[padding-inline:0px]',
      },
    },
    defaultVariants: { size: 'xs' },
  }
);
type InputGroupButtonProps = Omit<
  React.ComponentProps<typeof Button>,
  'size'
> & {
  size?: NonNullable<VariantProps<typeof inputGroupButtonVariants>['size']>;
};
function InputGroupButton({
  className,
  type = 'button',
  variant = 'ghost',
  size = 'xs',
  ...props
}: InputGroupButtonProps) {
  return (
    <Button
      type={type}
      data-slot="input-group-button"
      data-size={size}
      size={size.startsWith('icon') ? 'icon-sm' : 'sm'}
      variant={variant}
      className={cn(inputGroupButtonVariants({ size }), className)}
      {...props}
    />
  );
}

const textClasses =
  'nx:flex nx:items-center nx:[gap:8px] nx:[overflow-wrap:anywhere]';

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

type InputGroupInputProps = Omit<InputProps, 'mono'>;
/** The group's text control. It takes `mono` from its InputGroup. */
function InputGroupInput({ className, ...props }: InputGroupInputProps) {
  const mono = React.useContext(InputGroupMonoContext);
  return (
    <Input
      data-slot="input-group-control"
      mono={mono}
      className={cn(controlClasses, className)}
      {...props}
    />
  );
}

type InputGroupTextareaProps = React.ComponentProps<'textarea'>;
/** Retained multiline composition; standalone Textarea remains outside the pilot. */
function InputGroupTextarea({ className, ...props }: InputGroupTextareaProps) {
  return (
    <textarea
      data-slot="input-group-control"
      data-size="default"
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
