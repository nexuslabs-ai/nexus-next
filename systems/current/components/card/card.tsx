'use client';

import * as React from 'react';

import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';

import { cn } from '../../lib/cn.ts';

const cardVariants = cva(
  'nx:@container nx:flex nx:flex-col nx:box-border nx:[min-width:0] nx:[border:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)] nx:[border-radius:var(--nx-radius-panel)] nx:[box-shadow:none] nx:[color:var(--nx-color-foreground)] nx:[font:var(--nx-typography-font-body)]',
  {
    variants: {
      variant: {
        frame: 'nx:[background:var(--nx-color-container)]',
        panel: 'nx:[background:var(--nx-color-muted)]',
      },
    },
    defaultVariants: { variant: 'frame' },
  }
);

type CardProps = React.ComponentProps<'div'> & {
  asChild?: boolean;
  /**
   * The card's surface.
   *
   * - `frame`: a main group on the page, such as a course. Not for supporting detail that should recede.
   * - `panel`: a quiet group on the well, such as details beside a course. Not for the page's main content.
   */
  variant?: 'frame' | 'panel';
};
/** A div by default; opt into a named section with asChild and aria-labelledby. */
function Card({
  className,
  asChild = false,
  variant = 'frame',
  ...props
}: CardProps) {
  const Comp = asChild ? Slot : 'div';
  return (
    <Comp
      data-slot="card"
      data-variant={variant}
      className={cn(cardVariants({ variant }), className)}
      {...props}
    />
  );
}

// The header has no block padding, so its height is its text. Its block margins
// and inline padding give the card's padding, so an action pulled past the text
// inset stays inside the header. Its first row is one title line: the meta and
// action center on that line, and the next row starts 8px under the title.
// Below a 30rem (480px) card the title takes a full row and the action wraps
// under it, centered with the meta.
const headerClasses =
  'nx:flex nx:flex-wrap nx:items-start nx:@max-[30rem]:items-center nx:box-border nx:[min-width:0] nx:[column-gap:var(--nx-spacing-3)] nx:[row-gap:var(--nx-spacing-2)] nx:[padding-inline:var(--nx-card-padding)] nx:[margin-block-start:var(--nx-card-padding)] nx:last:[margin-block-end:var(--nx-card-padding)]';
// The title shares the header's row through its flex basis. In any other
// parent, such as a content column, it is as tall as its text. A page may move
// focus to a title, so a focused title draws the system's focus outline.
const titleClasses =
  'nx:[margin:0] nx:[min-width:0] nx:[[data-slot=card-header]>&]:[flex:1_1_12ch] nx:@max-[30rem]:[[data-slot=card-header]>&]:[flex-basis:100%] nx:[font:var(--nx-typography-font-title)] nx:[color:var(--nx-color-foreground)] nx:[overflow-wrap:anywhere] nx:text-balance nx:focus-visible:focus-outline';
const descriptionClasses =
  'nx:[margin:0] nx:[min-width:0] nx:[flex-basis:100%] nx:[font:var(--nx-typography-font-body)] nx:[color:var(--nx-color-muted-foreground)] nx:[overflow-wrap:anywhere]';
// Negative block margins take one small control's height back to one title
// line, so a row of small controls centers on the title's first line and
// reaches past the box without pushing the next row down. A taller action,
// such as a default-size Button or two rows of controls, grows the header by
// what it adds. Below 30rem it takes its own row, with no pull. The end pull
// puts a small icon action's glyph, not its button, on the text inset.
const actionClasses =
  'nx:flex nx:flex-wrap nx:items-center nx:content-center nx:[gap:var(--nx-control-gap)] nx:[min-width:0] nx:[max-width:100%] nx:[margin-block:calc((var(--nx-typography-line-height-title)-max(var(--nx-control-height-sm),calc(1lh+2*var(--nx-spacing-2))))/2)] nx:@max-[30rem]:[margin-block:0] nx:[margin-inline-start:auto] nx:@max-[30rem]:[margin-inline-start:0] nx:[margin-inline-end:calc((var(--nx-control-height-sm)-var(--nx-icon-size-sm))/-2)]';
// Straight after a header, the footer and edge-to-edge content start the
// card's padding below it, as the card's edge does below a header that comes
// last.
const footerClasses =
  'nx:flex nx:flex-wrap nx:items-center nx:justify-end nx:box-border nx:[min-width:0] nx:[gap:var(--nx-control-gap)] nx:[padding:var(--nx-card-padding)] nx:[border-block-start:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)] nx:[[data-slot=card-header]+&]:[margin-block-start:var(--nx-card-padding)]';
const metaClasses =
  'nx:[min-width:0] nx:[font:var(--nx-typography-font-caption)] nx:[color:var(--nx-color-muted-foreground)] nx:[overflow-wrap:anywhere] nx:[[data-slot=card-header]>&]:[padding-block:calc((var(--nx-typography-line-height-title)-1lh)/2)] nx:[[data-slot=card-footer]>&]:[margin-inline-end:auto]';
const rowClasses =
  'nx:flex nx:flex-wrap nx:items-center nx:justify-between nx:[gap:var(--nx-spacing-3)] nx:[padding-block:var(--nx-spacing-3)] nx:[padding-inline:var(--nx-card-padding)] nx:[min-width:0] nx:[overflow-wrap:anywhere] nx:[border-block-end:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)] nx:last:[border-block-end-width:0]';

type CardTitleProps = React.ComponentProps<'h3'> & { asChild?: boolean };
function CardTitle({ asChild = false, className, ...props }: CardTitleProps) {
  const Comp = asChild ? Slot : 'h3';
  return (
    <Comp
      data-slot="card-title"
      className={cn(titleClasses, className)}
      {...props}
    />
  );
}

// The card does not clip, so a focus outline at its edge always shows. Edge to
// edge content rounds the corners it shares with the card, and passes them to
// its first and last child, such as a media slot.
const cardContentVariants = cva(
  'nx:flex nx:flex-1 nx:flex-col nx:box-border nx:[min-width:0]',
  {
    variants: {
      padding: {
        default:
          'nx:[padding:var(--nx-card-padding)] nx:[gap:var(--nx-card-gap)] nx:[[data-slot=card-header]+&]:[padding-block-start:var(--nx-card-gap)] nx:[[data-padding=default]+&]:[border-block-start:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)]',
        none: 'nx:[padding:0] nx:[gap:0] nx:[[data-slot=card-header]+&]:[margin-block-start:var(--nx-card-padding)] nx:first:[border-start-start-radius:calc(var(--nx-radius-panel)-var(--nx-borderwidth-default))] nx:first:[border-start-end-radius:calc(var(--nx-radius-panel)-var(--nx-borderwidth-default))] nx:last:[border-end-start-radius:calc(var(--nx-radius-panel)-var(--nx-borderwidth-default))] nx:last:[border-end-end-radius:calc(var(--nx-radius-panel)-var(--nx-borderwidth-default))] nx:[&>:first-child]:[border-start-start-radius:inherit] nx:[&>:first-child]:[border-start-end-radius:inherit] nx:[&>:last-child]:[border-end-start-radius:inherit] nx:[&>:last-child]:[border-end-end-radius:inherit]',
      },
    },
    defaultVariants: { padding: 'default' },
  }
);
type CardContentProps = React.ComponentProps<'div'> & {
  padding?: 'default' | 'none';
};
/**
 * A column of content with a 20px inset and a 16px gap. Use `none` to remove
 * both, so media and CardRows run edge to edge.
 */
function CardContent({
  className,
  padding = 'default',
  ...props
}: CardContentProps) {
  return (
    <div
      data-slot="card-content"
      data-padding={padding}
      className={cn(cardContentVariants({ padding }), className)}
      {...props}
    />
  );
}

type CardHeaderProps = React.ComponentProps<'div'>;
function CardHeader({ className, ...props }: CardHeaderProps) {
  return (
    <div
      data-slot="card-header"
      className={cn(headerClasses, className)}
      {...props}
    />
  );
}

type CardDescriptionProps = React.ComponentProps<'p'>;
function CardDescription({ className, ...props }: CardDescriptionProps) {
  return (
    <p
      data-slot="card-description"
      className={cn(descriptionClasses, className)}
      {...props}
    />
  );
}

type CardActionProps = React.ComponentProps<'div'>;
function CardAction({ className, ...props }: CardActionProps) {
  return (
    <div
      data-slot="card-action"
      className={cn(actionClasses, className)}
      {...props}
    />
  );
}

type CardFooterProps = React.ComponentProps<'div'>;
function CardFooter({ className, ...props }: CardFooterProps) {
  return (
    <div
      data-slot="card-footer"
      className={cn(footerClasses, className)}
      {...props}
    />
  );
}

type CardMetaProps = React.ComponentProps<'span'>;
function CardMeta({ className, ...props }: CardMetaProps) {
  return (
    <span
      data-slot="card-meta"
      className={cn(metaClasses, className)}
      {...props}
    />
  );
}

type CardRowProps = React.ComponentProps<'div'>;
function CardRow({ className, ...props }: CardRowProps) {
  return (
    <div
      data-slot="card-row"
      className={cn(rowClasses, className)}
      {...props}
    />
  );
}

export {
  Card,
  CardAction,
  type CardActionProps,
  CardContent,
  type CardContentProps,
  CardDescription,
  type CardDescriptionProps,
  CardFooter,
  type CardFooterProps,
  CardHeader,
  type CardHeaderProps,
  CardMeta,
  type CardMetaProps,
  type CardProps,
  CardRow,
  type CardRowProps,
  CardTitle,
  type CardTitleProps,
};
