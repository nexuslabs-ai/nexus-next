'use client';

import * as React from 'react';

import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/utils';
import { activeLook } from '../../looks/active-look';
import { Button } from '../button/button';
import type { InputProps } from '../input/input';
import { InputVisualContext } from '../input/input-visual-context';

import { InputGroupVisualContext } from './input-group-visual-context';

const inputGroupVariants = cva(activeLook.inputGroup.parts.root, {
  variants: { variant: activeLook.inputGroup.variants },
  defaultVariants: { variant: 'bordered' },
});
type InputGroupProps = React.ComponentProps<'div'> &
  VariantProps<typeof inputGroupVariants>;
/** One visible field box. Native controls own disabled/readOnly/invalid semantics. */
function InputGroup({
  className,
  variant = 'bordered',
  ...props
}: InputGroupProps) {
  const visual = React.useContext(InputGroupVisualContext);
  const resolvedVariant = variant ?? 'bordered';
  return (
    <div
      data-slot="input-group"
      data-variant={variant ?? 'bordered'}
      role="group"
      className={cn(
        visual.parts.root,
        visual.variants[resolvedVariant],
        className
      )}
      {...props}
    />
  );
}
const inputGroupAddonVariants = cva(activeLook.inputGroup.parts.addon, {
  variants: { align: activeLook.inputGroup.align },
  defaultVariants: { align: 'inline-start' },
});
type InputGroupAddonProps = React.ComponentProps<'div'> &
  VariantProps<typeof inputGroupAddonVariants>;
function InputGroupAddon({
  className,
  align = 'inline-start',
  ...props
}: InputGroupAddonProps) {
  const visual = React.useContext(InputGroupVisualContext);
  const resolvedAlign = align ?? 'inline-start';
  return (
    <div
      role="group"
      data-slot="input-group-addon"
      data-align={align}
      className={cn(visual.parts.addon, visual.align[resolvedAlign], className)}
      {...props}
    />
  );
}
const inputGroupButtonVariants = cva(activeLook.inputGroup.parts.action, {
  variants: { size: activeLook.inputGroup.actionSizes },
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
  const visual = React.useContext(InputGroupVisualContext);
  const resolvedSize = size ?? 'xs';
  return (
    <Button
      type={type}
      data-slot="input-group-button"
      data-size={resolvedSize}
      size={resolvedSize.startsWith('icon') ? 'icon-sm' : 'sm'}
      variant={variant}
      className={cn(
        visual.parts.action,
        visual.actionSizes[resolvedSize],
        className
      )}
      {...props}
    />
  );
}
type InputGroupTextProps = React.ComponentProps<'span'>;
function InputGroupText({ className, ...props }: InputGroupTextProps) {
  const visual = React.useContext(InputGroupVisualContext);
  return (
    <span
      data-slot="input-group-text"
      className={cn(visual.parts.text, className)}
      {...props}
    />
  );
}
type InputGroupInputProps = Omit<InputProps, 'variant'>;
function InputGroupInput({
  className,
  size = 'default',
  mono = false,
  ...props
}: InputGroupInputProps) {
  const visual = React.useContext(InputGroupVisualContext);
  const input = React.useContext(InputVisualContext);
  const resolvedSize = size ?? 'default';
  return (
    <input
      data-slot="input-group-control"
      data-size={resolvedSize}
      data-mono={mono || undefined}
      className={cn(
        visual.parts.control,
        input.sizes[resolvedSize],
        mono && input.mono[resolvedSize],
        className
      )}
      {...props}
    />
  );
}
type InputGroupTextareaProps = React.ComponentProps<'textarea'>;
/** Retained multiline composition; standalone Textarea remains outside the pilot. */
function InputGroupTextarea({ className, ...props }: InputGroupTextareaProps) {
  const visual = React.useContext(InputGroupVisualContext);
  const input = React.useContext(InputVisualContext);
  return (
    <textarea
      data-slot="input-group-control"
      data-size="default"
      className={cn(
        visual.parts.control,
        input.sizes.default,
        visual.parts.textarea,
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
