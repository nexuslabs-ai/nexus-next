'use client';

import * as React from 'react';

import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/cn.ts';
import { Button, type ButtonProps } from '../button/button.tsx';
import {
  inputMonoProps,
  type InputProps,
  inputVariants,
  preventRepeatedEnter,
} from '../input/input.tsx';

type InputVariant = NonNullable<InputProps['variant']>;

/** The group's variant, so its bare text control takes mono's attributes. */
const InputGroupVariantContext = React.createContext<InputVariant>('bordered');

// Elements that take a press, and focus, of their own: the control, buttons
// and any interactive element an addon holds.
const interactiveSelector =
  'a[href], button, input, select, textarea, [tabindex]';

/** Whether a press on `target` belongs to an interactive element inside `group`. */
function takesOwnPress(target: Element, group: Element) {
  const control = target.closest(interactiveSelector);
  return control !== null && group.contains(control);
}

// The group is the field box and takes Input's variant classes. It reads the
// size from its text control and sets the field height, text inset and glyph
// size from it. A press anywhere on it focuses the control, so it shows the
// text cursor.
const inputGroupVariants = cva(
  'nx:cursor-text nx:flex nx:flex-wrap nx:items-center nx:[gap:var(--nx-control-gap)] nx:[--nx-field-glyph:var(--nx-icon-size-md)] nx:has-[>[data-slot=input-group-control][data-size=sm]]:[--nx-field-height:var(--nx-control-height-sm)] nx:has-[>[data-slot=input-group-control][data-size=sm]]:[--nx-field-inset:var(--nx-control-inset-sm)] nx:has-[>[data-slot=input-group-control][data-size=sm]]:[--nx-field-glyph:var(--nx-icon-size-sm)] nx:has-[>[data-slot=input-group-control][data-size=lg]]:[--nx-field-height:var(--nx-control-height-lg)] nx:has-[>[data-slot=input-group-control][data-size=lg]]:[--nx-field-inset:var(--nx-control-inset-lg)] nx:has-[>[data-slot=input-group-control][data-size=lg]]:[--nx-field-glyph:var(--nx-icon-size-lg)]'
);
type InputGroupProps = React.ComponentProps<'div'> & {
  /**
   * The field's look, as on Input. `mono` sets the typed value in the code
   * font and turns off the control's spellcheck, autocapitalize and
   * autocorrect. Addon text keeps the body font.
   */
  variant?: InputVariant;
};
/**
 * One field box. Its text control owns disabled, read-only and invalid
 * semantics, and the box shows them. A press on an addon or the inset focuses
 * the text control.
 */
function InputGroup({
  className,
  variant = 'bordered',
  onMouseDown,
  ...props
}: InputGroupProps) {
  // Cancelling the press keeps focus off the page body.
  function focusControl(event: React.MouseEvent<HTMLDivElement>) {
    const group = event.currentTarget;
    if (!takesOwnPress(event.target as Element, group)) {
      event.preventDefault();
      group
        .querySelector<HTMLElement>('[data-slot=input-group-control]')
        ?.focus();
    }
    onMouseDown?.(event);
  }

  return (
    <InputGroupVariantContext value={variant}>
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- the press only hands focus to the control, which keyboard users reach with Tab */}
      <div
        data-slot="input-group"
        data-variant={variant}
        role="group"
        className={cn(
          inputVariants({ variant }),
          inputGroupVariants(),
          className
        )}
        onMouseDown={focusControl}
        {...props}
      />
    </InputGroupVariantContext>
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
// below. The label is centered, so it needs no block padding. It keeps the
// arrow over the field's text cursor. Its transparent ::after reaches past its
// own edge, the action inset and the field's edge, so a press anywhere across
// the field's height lands on it. Its sides stay on the action's box.
const inputGroupButtonVariants = cva(
  'nx:[cursor:default] nx:self-stretch nx:after:absolute nx:after:[inset-inline:0] nx:after:[inset-block:calc(-1*var(--nx-field-action-inset)_-_2*var(--nx-borderwidth-default))] nx:[margin-block:var(--nx-field-action-inset)] nx:[padding-block:0px] nx:[min-height:calc(var(--nx-field-height)_-_2*var(--nx-borderwidth-default)_-_2*var(--nx-field-action-inset))] nx:[&_svg]:size-[var(--nx-field-glyph)]',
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
/**
 * A named action inside the field. It is a Button, with Button's variants and
 * focus outline. A pointer press leaves focus in the field, and Tab still
 * reaches the action.
 */
function InputGroupButton({
  className,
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
      data-slot="input-group-button"
      data-size={size}
      size={size.startsWith('icon') ? 'icon' : 'sm'}
      className={cn(inputGroupButtonVariants({ size }), className)}
      {...props}
      onMouseDown={keepFieldFocus}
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

// The input fills the field's height inside its edge. It keeps a basis of six
// of its own characters' width (6em, 96px at 16px), so a prefix and an action
// that would leave it less wrap the action to a second row inside the field.
const inputClasses =
  'nx:[flex:1_1_6em] nx:[padding:0] nx:[min-height:calc(max(var(--nx-field-height),calc(1lh_+_2*var(--nx-spacing-2)))_-_2*var(--nx-borderwidth-default))]';

const textareaClasses =
  'nx:basis-full nx:[padding:var(--nx-spacing-3)_0] nx:resize-y';

type InputGroupInputProps = Omit<InputProps, 'variant'>;
/**
 * The group's text control. Its `size` sizes the group, and the group sets the
 * variant. A held Enter submits its form once.
 */
function InputGroupInput({
  className,
  size = 'default',
  onKeyDown,
  ...props
}: InputGroupInputProps) {
  const variant = React.useContext(InputGroupVariantContext);

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    preventRepeatedEnter(event);
    onKeyDown?.(event);
  }

  return (
    <input
      data-slot="input-group-control"
      data-size={size}
      className={cn(controlClasses, inputClasses, className)}
      {...(variant === 'mono' ? inputMonoProps : undefined)}
      {...props}
      onKeyDown={handleKeyDown}
    />
  );
}

function isSubmitButton(
  element: Element
): element is HTMLButtonElement | HTMLInputElement {
  const control =
    element instanceof HTMLButtonElement || element instanceof HTMLInputElement;
  return control && (element.type === 'submit' || element.type === 'image');
}

/**
 * Submits `form` as Enter in a one-line field does: it clicks the form's first
 * submit button, which ignores the click while disabled and cancels it while
 * pending. A form without a submit button submits directly.
 */
function submitLikeEnter(form: HTMLFormElement) {
  const submitter = Array.from(form.elements).find(isSubmitButton);
  if (submitter) {
    submitter.click();
    return;
  }
  form.requestSubmit();
}

/** Ctrl or Meta with Enter submits the textarea's form, once per press. */
function submitOnModEnter(event: React.KeyboardEvent<HTMLTextAreaElement>) {
  if (event.key !== 'Enter' || !(event.ctrlKey || event.metaKey)) return;
  // An Enter that ends an input method's composition is not a submit.
  if (event.nativeEvent.isComposing || event.keyCode === 229) return;
  event.preventDefault();
  // A held key repeats its keydown. Only the first press submits.
  const form = event.currentTarget.form;
  if (event.repeat || !form) return;
  submitLikeEnter(form);
}

type InputGroupTextareaProps = React.ComponentProps<'textarea'>;
/**
 * The group's multiline text control, at the default size. Enter adds a line,
 * and Ctrl or Meta with Enter submits its form once, however long it is held,
 * unless its submit button is disabled or pending.
 */
function InputGroupTextarea({
  className,
  onKeyDown,
  ...props
}: InputGroupTextareaProps) {
  const variant = React.useContext(InputGroupVariantContext);

  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    submitOnModEnter(event);
    onKeyDown?.(event);
  }

  return (
    <textarea
      data-slot="input-group-control"
      data-size="default"
      className={cn(controlClasses, textareaClasses, className)}
      {...(variant === 'mono' ? inputMonoProps : undefined)}
      {...props}
      onKeyDown={handleKeyDown}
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
