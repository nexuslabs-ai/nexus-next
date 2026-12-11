'use client';

import * as React from 'react';

import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/cn.ts';
import { Button } from '../button/button.tsx';
import { Input, type InputProps } from '../input/input.tsx';

const controlSelector = '[data-slot="input-group-control"]';

// The group draws the one field box. The inner control gives up its own edge,
// fill and focus ring; the group's :has() states stand in for them.
const controlReset =
  'nx:[min-width:0] nx:flex-1 nx:[border:0]! nx:[background:transparent]! nx:[color:inherit] nx:focus-visible:outline-hidden! nx:disabled:cursor-not-allowed';

// The group's 1px border sits outside the control, so each size loses 2px.
const controlSizes = {
  sm: 'nx:[min-height:calc(max(var(--nx-control-height-sm),calc(1lh+8px))-2px)]!',
  default:
    'nx:[min-height:calc(max(var(--nx-control-height-md),calc(1lh+8px))-2px)]!',
  lg: 'nx:[min-height:calc(max(var(--nx-control-height-lg),calc(1lh+8px))-2px)]!',
};

const inputGroupVariants = cva(
  'nx:field nx:flex nx:flex-wrap nx:items-center nx:[--nx-field-edge:var(--nx-color-control-border)] nx:[--nx-field-fill:var(--nx-color-control-background)]'
);
type InputGroupProps = React.ComponentProps<'div'>;
/** One visible field box. Native controls own disabled/readOnly/invalid semantics. */
function InputGroup({ className, ...props }: InputGroupProps) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(inputGroupVariants(), className)}
      {...props}
    />
  );
}

const inputGroupAddonVariants = cva(
  'nx:flex nx:shrink-0 nx:items-center nx:[gap:8px] nx:[padding-inline:12px] nx:[color:var(--nx-color-muted-foreground-subtle)] nx:[&_svg]:[width:16px] nx:[&_svg]:[height:16px]',
  {
    variants: {
      align: {
        'inline-start': 'nx:order-first',
        'inline-end': 'nx:order-last',
        'block-start': 'nx:order-first nx:basis-full nx:[padding-block:8px]',
        'block-end': 'nx:order-last nx:basis-full nx:[padding-block:8px]',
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
  onClick,
  ...props
}: InputGroupAddonProps) {
  function focusControl(event: React.MouseEvent<HTMLDivElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if ((event.target as HTMLElement).closest('button')) return;
    event.currentTarget.parentElement
      ?.querySelector<HTMLElement>(controlSelector)
      ?.focus();
  }

  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions -- pointer convenience only, the control stays keyboard-reachable
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(inputGroupAddonVariants({ align }), className)}
      onClick={focusControl}
      {...props}
    />
  );
}

const inputGroupButtonVariants = cva('nx:[padding-block:0]', {
  variants: {
    size: {
      xs: 'nx:[min-height:var(--nx-control-height-sm)] nx:[padding-inline:8px]',
      sm: 'nx:[min-height:var(--nx-control-height-sm)] nx:[padding-inline:12px]',
      'icon-xs':
        'nx:[min-height:var(--nx-control-height-sm)] nx:[width:var(--nx-control-height-sm)] nx:[padding:0]',
      'icon-sm':
        'nx:[min-height:var(--nx-control-height-sm)] nx:[width:var(--nx-control-height-sm)] nx:[padding:0]',
    },
  },
  defaultVariants: { size: 'xs' },
});
type InputGroupButtonProps = Omit<React.ComponentProps<typeof Button>, 'size'> &
  VariantProps<typeof inputGroupButtonVariants>;
function InputGroupButton({
  className,
  type = 'button',
  variant = 'ghost',
  size = 'xs',
  ...props
}: InputGroupButtonProps) {
  const resolvedSize = size ?? 'xs';
  return (
    <Button
      type={type}
      data-slot="input-group-button"
      data-size={resolvedSize}
      size={resolvedSize.startsWith('icon') ? 'icon-sm' : 'sm'}
      variant={variant}
      className={cn(
        inputGroupButtonVariants({ size: resolvedSize }),
        className
      )}
      {...props}
    />
  );
}

type InputGroupTextProps = React.ComponentProps<'span'>;
function InputGroupText({ className, ...props }: InputGroupTextProps) {
  return (
    <span
      data-slot="input-group-text"
      className={cn(
        'nx:[font-family:var(--nx-typography-family-font-sans)] nx:[font-size:calc(var(--nx-typography-size-sm)*var(--nx-ui-scale))] nx:[line-height:calc(20px*var(--nx-ui-scale))]',
        className
      )}
      {...props}
    />
  );
}

type InputGroupInputProps = InputProps;
function InputGroupInput({
  className,
  size = 'default',
  ...props
}: InputGroupInputProps) {
  return (
    <Input
      data-slot="input-group-control"
      size={size}
      className={cn(controlReset, controlSizes[size], className)}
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
      className={cn(
        'nx:field-input nx:[font-size:calc(var(--nx-typography-size-sm)*var(--nx-ui-scale))] nx:[line-height:calc(20px*var(--nx-ui-scale))]',
        controlReset,
        'nx:basis-full nx:resize-y nx:[min-height:96px] nx:[padding-block:8px]',
        className
      )}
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
