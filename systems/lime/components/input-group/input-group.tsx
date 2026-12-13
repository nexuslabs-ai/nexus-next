'use client';

import * as React from 'react';

import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/cn.ts';
import { Button } from '../button/button.tsx';
import { Input, type InputProps } from '../input/input.tsx';

// The group draws the one field box. The inner control gives up its own edge,
// fill and focus ring; the group's :has() states stand in for them.
const controlResetClasses =
  'nx:[min-width:0] nx:flex-1 nx:[border:0]! nx:[background:transparent]! nx:[color:inherit] nx:focus-visible:outline-hidden! nx:disabled:cursor-not-allowed';

// The group's 1px border sits outside the control, so each size loses 2px.
const controlSizeClasses = {
  sm: 'nx:[min-height:calc(max(var(--nx-control-height-sm),calc(1lh+8px))-2px)]!',
  default:
    'nx:[min-height:calc(max(var(--nx-control-height-md),calc(1lh+8px))-2px)]!',
  lg: 'nx:[min-height:calc(max(var(--nx-control-height-lg),calc(1lh+8px))-2px)]!',
};

// A press anywhere on the group focuses the control, so it shows the text
// cursor. The height and line variables give the field's inner height, read
// from the control's size, for an in-group button's hit area.
const inputGroupVariants = cva(
  'nx:field nx:cursor-text nx:flex nx:flex-wrap nx:items-center nx:[--nx-field-edge:var(--nx-color-control-border)] nx:[--nx-field-fill:var(--nx-color-control-background)] nx:[--nx-field-height:var(--nx-control-height-md)] nx:[--nx-field-line:calc(20px*var(--nx-ui-scale))] nx:has-[>[data-slot=input-group-control][data-size=sm]]:[--nx-field-height:var(--nx-control-height-sm)] nx:has-[>[data-slot=input-group-control][data-size=lg]]:[--nx-field-height:var(--nx-control-height-lg)] nx:has-[>[data-slot=input-group-control][data-size=lg]]:[--nx-field-line:calc(24px*var(--nx-ui-scale))]'
);

// Elements that take a press, and focus, of their own: the control, buttons,
// and any interactive element an addon holds.
const interactiveSelector =
  'a[href], button, input, select, textarea, [tabindex]';

type InputGroupProps = React.ComponentProps<'div'>;
/** One visible field box. Native controls own disabled/readOnly/invalid semantics. */
function InputGroup({ className, onMouseDown, ...props }: InputGroupProps) {
  // A press on an addon's decoration or the inset focuses the control, so the
  // whole field takes a click. Cancelling the press keeps focus off the page
  // body. A press on an interactive element inside the group stays with it.
  // `closest` also reaches the group's ancestors, such as a Dialog body with
  // a tabindex, so a match outside the group, or the group, doesn't count.
  function focusControl(event: React.MouseEvent<HTMLDivElement>) {
    const group = event.currentTarget;
    const interactive = (event.target as Element).closest(interactiveSelector);
    const ownPress =
      interactive !== null &&
      interactive !== group &&
      group.contains(interactive);
    if (!ownPress) {
      event.preventDefault();
      group
        .querySelector<HTMLElement>('[data-slot=input-group-control]')
        ?.focus();
    }
    onMouseDown?.(event);
  }

  return (
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- the press only hands focus to the control, which keyboard users reach with Tab
    <div
      data-slot="input-group"
      role="group"
      className={cn(inputGroupVariants(), className)}
      onMouseDown={focusControl}
      {...props}
    />
  );
}

// An inline-end addon wrapped onto its own row stays at the row's end.
const inputGroupAddonVariants = cva(
  'nx:flex nx:shrink-0 nx:items-center nx:[gap:8px] nx:[padding-inline:12px] nx:[color:var(--nx-color-muted-foreground-subtle)] nx:[&_svg]:[width:16px] nx:[&_svg]:[height:16px]',
  {
    variants: {
      align: {
        'inline-start': 'nx:order-first',
        'inline-end': 'nx:order-last nx:ms-auto',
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

// The button keeps the arrow over the field's text cursor. Its transparent
// ::after reaches from its own edges to the field's outer edges, so a press
// anywhere across the field's height lands on it. The field's height inside
// its 1px edge is the control's floor, or the button's own height when the
// button is taller. The ::after's inline edges stay put.
const inputGroupButtonVariants = cva(
  'nx:[padding-block:0] nx:[cursor:default] nx:after:absolute nx:after:[inset-inline:0] nx:after:[inset-block:calc((100%-max(100%,max(var(--nx-field-height),var(--nx-field-line)+8px)-2px))/2-1px)]',
  {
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
  }
);
type InputGroupButtonProps = Omit<
  React.ComponentProps<typeof Button>,
  'size'
> & {
  size?: NonNullable<VariantProps<typeof inputGroupButtonVariants>['size']>;
};
/**
 * An action inside the field. A pointer press leaves focus in the field, and
 * Tab still reaches the action.
 */
function InputGroupButton({
  className,
  type = 'button',
  variant = 'ghost',
  size = 'xs',
  onMouseDown,
  ...props
}: InputGroupButtonProps) {
  function keepFieldFocus(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    onMouseDown?.(event);
  }

  return (
    <Button
      type={type}
      data-slot="input-group-button"
      data-size={size}
      size={size.startsWith('icon') ? 'icon-sm' : 'sm'}
      variant={variant}
      className={cn(inputGroupButtonVariants({ size }), className)}
      onMouseDown={keepFieldFocus}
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
// The 96px basis makes the group wrap an addon onto its own row before the
// control gets narrower than that.
function InputGroupInput({
  className,
  size = 'default',
  ...props
}: InputGroupInputProps) {
  return (
    <Input
      data-slot="input-group-control"
      size={size}
      className={cn(
        controlResetClasses,
        'nx:basis-[96px]',
        controlSizeClasses[size],
        className
      )}
      {...props}
    />
  );
}

/**
 * Submits `form` as Enter in a one-line field does: it clicks the form's first
 * submit button, which ignores the click while disabled and cancels it while
 * pending. A form without a submit button submits directly.
 */
function submitLikeEnter(form: HTMLFormElement) {
  const submitter = Array.from(form.elements).find(isSubmitButton);
  if (submitter) submitter.click();
  else form.requestSubmit();
}

function isSubmitButton(
  element: Element
): element is HTMLButtonElement | HTMLInputElement {
  const control =
    element instanceof HTMLButtonElement || element instanceof HTMLInputElement;
  return control && (element.type === 'submit' || element.type === 'image');
}

type InputGroupTextareaProps = React.ComponentProps<'textarea'>;
/**
 * Retained multiline composition; standalone Textarea remains outside the
 * pilot. Enter adds a line, and Ctrl or Meta with Enter submits its form once,
 * however long it is held, unless its submit button is disabled or pending.
 */
function InputGroupTextarea({
  className,
  onKeyDown,
  ...props
}: InputGroupTextareaProps) {
  function submitOnModEnter(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    const modEnter =
      event.key === 'Enter' &&
      (event.ctrlKey || event.metaKey) &&
      !event.nativeEvent.isComposing;
    if (modEnter) {
      event.preventDefault();
      const form = event.currentTarget.form;
      // A held key repeats its keydown. Only the first press submits.
      if (form && !event.repeat) submitLikeEnter(form);
    }
    onKeyDown?.(event);
  }

  return (
    <textarea
      data-slot="input-group-control"
      data-size="default"
      className={cn(
        'nx:field-input nx:[font-size:calc(var(--nx-typography-size-sm)*var(--nx-ui-scale))] nx:[line-height:calc(20px*var(--nx-ui-scale))]',
        controlResetClasses,
        'nx:basis-full nx:resize-y nx:[min-height:96px] nx:[padding-block:8px]',
        className
      )}
      onKeyDown={submitOnModEnter}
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
