'use client';

import * as React from 'react';

import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../lib/cn.ts';
import { Button } from '../button/button.tsx';
import {
  Input,
  inputMonoClasses,
  inputMonoProps,
  type InputProps,
} from '../input/input.tsx';

const InputGroupMonoContext = React.createContext(false);

// The fill variable inherits, so the control's autofill paint follows the
// group's state. The 96px basis makes the group wrap an addon onto its own row
// before the control gets narrower than that.
const controlClasses =
  'nx:flex-1 nx:basis-[96px] nx:[border:0]! nx:[padding:0]! nx:[background:transparent]! nx:[--nx-field-fill:inherit]! nx:[--nx-field-halo:0_0_0_0_transparent]! nx:[min-height:calc(max(var(--nx-field-height),calc(1lh+8px))-2*var(--nx-borderwidth-default))]!';

const textareaClasses =
  'nx:field-input nx:basis-full nx:[min-width:0] nx:[min-height:64px] nx:[margin:0] nx:[padding:12px_0] nx:[border:0] nx:[background:transparent] nx:[color:inherit] nx:[font:var(--nx-typography-font-body-sm)] nx:[cursor:inherit] nx:resize-y';

// `:has()` reads the size from the text control. The control's own floor sets
// the group's height, so the group's minimum is the height token alone. A
// press anywhere on the group focuses the control, so it shows the text cursor.
const inputGroupVariants = cva(
  'nx:field nx:cursor-text nx:group/input-group nx:flex nx:flex-wrap nx:items-center nx:[gap:8px] nx:[min-height:var(--nx-field-height)]! nx:[--nx-field-height:var(--nx-control-height-md)] nx:[--nx-field-inset:var(--nx-control-inset-md)] nx:[--nx-field-glyph:var(--nx-icon-size-md)] nx:has-[>[data-slot=input-group-control][data-size=sm]]:[--nx-field-height:var(--nx-control-height-sm)] nx:has-[>[data-slot=input-group-control][data-size=sm]]:[--nx-field-inset:var(--nx-control-inset-sm)] nx:has-[>[data-slot=input-group-control][data-size=sm]]:[--nx-field-glyph:var(--nx-icon-size-sm)] nx:has-[>[data-slot=input-group-control][data-size=lg]]:[--nx-field-height:var(--nx-control-height-lg)] nx:has-[>[data-slot=input-group-control][data-size=lg]]:[--nx-field-inset:var(--nx-control-inset-lg)]'
);
// Elements that take a press, and focus, of their own: the control, buttons,
// and any interactive element an addon holds.
const interactiveSelector =
  'a[href], button, input, select, textarea, [tabindex]';

type InputGroupProps = React.ComponentProps<'div'> & {
  /** Sets the value in mono for technical text, such as IDs. The value stays as typed. */
  mono?: boolean;
};
/** One visible field box. Native controls own disabled/readOnly/invalid semantics. */
function InputGroup({
  className,
  mono = false,
  onMouseDown,
  ...props
}: InputGroupProps) {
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
    <InputGroupMonoContext value={mono}>
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions -- the press only hands focus to the control, which keyboard users reach with Tab */}
      <div
        data-slot="input-group"
        role="group"
        className={cn(inputGroupVariants(), className)}
        onMouseDown={focusControl}
        {...props}
      />
    </InputGroupMonoContext>
  );
}

// An addon's edge part sits at the spec's optical inset from the field edge,
// pulled out of the group's text inset: a glyph at (height - glyph) / 2 - 1px,
// a 20px keycap at (height - 20px) / 2 - 1px, and an action flush with it.
// An inline-end addon wrapped onto its own row stays at the row's end.
const inputGroupAddonVariants = cva(
  'nx:flex nx:shrink-0 nx:items-center nx:self-stretch nx:[gap:8px] nx:[font:var(--nx-typography-font-label-sm)] nx:[letter-spacing:var(--nx-typography-letterspacing-label-sm)] nx:uppercase nx:[color:var(--nx-field-text-subtle)] nx:group-has-[>[data-slot=input-group-control][data-size=lg]]/input-group:[font:var(--nx-typography-font-label)] nx:group-has-[>[data-slot=input-group-control][data-size=lg]]/input-group:[letter-spacing:var(--nx-typography-letterspacing-label)] nx:[&_svg]:[width:var(--nx-field-glyph)] nx:[&_svg]:[height:var(--nx-field-glyph)] nx:[&_svg]:shrink-0 nx:[&>kbd]:inline-flex nx:[&>kbd]:items-center nx:[&>kbd]:[min-height:20px] nx:[&>kbd]:[padding-inline:4px] nx:[&>kbd]:[border:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)] nx:[&>kbd]:[font:inherit]',
  {
    variants: {
      align: {
        'inline-start':
          'nx:order-first nx:has-[>svg:first-child]:[margin-inline-start:calc((var(--nx-field-height)-var(--nx-field-glyph))/2-var(--nx-borderwidth-default)-var(--nx-field-inset))] nx:has-[>[data-slot=input-group-button]:first-child]:[margin-inline-start:calc(-1*var(--nx-field-inset))]',
        'inline-end':
          'nx:order-last nx:ms-auto nx:has-[>svg:last-child]:[margin-inline-end:calc((var(--nx-field-height)-var(--nx-field-glyph))/2-var(--nx-borderwidth-default)-var(--nx-field-inset))] nx:has-[>kbd:last-child]:[margin-inline-end:calc((var(--nx-field-height)-20px)/2-var(--nx-borderwidth-default)-var(--nx-field-inset))] nx:has-[>[data-slot=input-group-button]:last-child]:[margin-inline-end:calc(-1*var(--nx-field-inset))]',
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

// A flush cell as tall as the field inside its edge. It takes its addon's type
// and keeps the arrow over the field's text cursor. Its transparent ::after
// reaches past its own edge and the field's edge, so a press anywhere across
// the field's height lands on it. Its inline edges stay put.
const inputGroupButtonVariants = cva(
  'nx:[cursor:default] nx:after:absolute nx:after:[inset-inline:0] nx:after:[inset-block:calc(-2*var(--nx-borderwidth-default))] nx:self-stretch nx:[min-height:calc(var(--nx-field-height)-2*var(--nx-borderwidth-default))] nx:[font:inherit] nx:[letter-spacing:inherit] nx:[&_svg]:[width:var(--nx-field-glyph)] nx:[&_svg]:[height:var(--nx-field-glyph)]',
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
 * pilot. In a mono group it takes the code type and Input's mono editing
 * attributes. Enter adds a line, and Ctrl or Meta with Enter submits its form
 * once, however long it is held, unless its submit button is disabled or
 * pending.
 */
function InputGroupTextarea({
  className,
  onKeyDown,
  ...props
}: InputGroupTextareaProps) {
  const mono = React.useContext(InputGroupMonoContext);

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
        textareaClasses,
        mono && inputMonoClasses.default,
        className
      )}
      onKeyDown={submitOnModEnter}
      {...(mono ? inputMonoProps : undefined)}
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
