'use client';

import * as React from 'react';

import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';

import { cn } from '../../lib/cn.ts';

const cardVariants = cva(
  'nx:group/card nx:flex nx:flex-col nx:box-border nx:[min-width:0] nx:[--nx-card-inner-radius:calc(var(--nx-radius-card)_-_var(--nx-borderwidth-default))] nx:[&>:first-child]:[border-top-left-radius:var(--nx-card-inner-radius)] nx:[&>:first-child]:[border-top-right-radius:var(--nx-card-inner-radius)] nx:[&>:last-child]:[border-bottom-left-radius:var(--nx-card-inner-radius)] nx:[&>:last-child]:[border-bottom-right-radius:var(--nx-card-inner-radius)] nx:[background:var(--nx-color-container)] nx:[border:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)] nx:[border-radius:var(--nx-radius-card)] nx:[box-shadow:none] nx:[color:var(--nx-color-foreground)] nx:[font:var(--nx-typography-font-body)]',
  {
    variants: {
      variant: { frame: '', panel: '' },
    },
    defaultVariants: { variant: 'frame' },
  }
);

type CardProps = React.ComponentProps<'div'> & {
  asChild?: boolean;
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

const headerClasses =
  'nx:flex nx:flex-wrap nx:items-center nx:box-border nx:[min-width:0] nx:[min-height:var(--nx-layout-header-height)] nx:[gap:8px_12px] nx:[padding:8px_var(--nx-card-padding)] nx:[background:var(--nx-color-container)] nx:[border-block-end:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)]';
const titleClasses =
  'nx:[margin:0] nx:[min-width:0] nx:[flex:1_1_12ch] nx:[overflow-wrap:anywhere] nx:hyphens-auto nx:text-balance nx:[font:var(--nx-typography-font-title)] nx:[color:var(--nx-color-foreground)]';
// In the header, the description takes a last line of its own, so the title's
// line keeps its actions. Source order stays title, description, actions. Its
// end margin fills the rest of the line past the 65ch measure.
const descriptionClasses =
  'nx:[margin:0] nx:[min-width:0] nx:[max-width:65ch] nx:[color:var(--nx-color-muted-foreground)] nx:[overflow-wrap:anywhere] nx:[[data-slot=card-header]>&]:[flex-basis:100%] nx:[[data-slot=card-header]>&]:[margin-inline-end:max(0px,100%-65ch)] nx:[[data-slot=card-header]>&]:[order:1]';
const actionClasses =
  'nx:flex nx:flex-wrap nx:items-center nx:[gap:8px] nx:[min-width:0] nx:[max-width:100%] nx:[margin-inline-start:auto]';
const footerClasses =
  'nx:flex nx:flex-wrap nx:items-center nx:justify-end nx:box-border nx:[min-width:0] nx:[gap:8px] nx:[padding:var(--nx-card-padding)] nx:[background:var(--nx-color-container)] nx:[border-block-start:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)]';
const metaClasses =
  'nx:[min-width:0] nx:[font:var(--nx-typography-font-caption)] nx:[letter-spacing:var(--nx-typography-letterspacing-caption)] nx:[color:var(--nx-color-muted-foreground)] nx:[overflow-wrap:anywhere] nx:[[data-slot=card-footer]>&]:[margin-inline-end:auto]';
const rowClasses =
  'nx:flex nx:flex-wrap nx:items-center nx:justify-between nx:[gap:12px] nx:[padding:12px_var(--nx-card-padding)] nx:[min-width:0] nx:[overflow-wrap:anywhere] nx:[border-block-end:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)] nx:last:[border-block-end-width:0]';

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

const cardContentVariants = cva(
  'nx:flex nx:flex-1 nx:flex-col nx:box-border nx:[min-width:0] nx:group-data-[variant=panel]/card:[background:var(--nx-color-muted)] nx:[[data-slot=card-content]+&]:[border-block-start:var(--nx-borderwidth-default)_solid_var(--nx-color-border-default)]',
  {
    variants: {
      padding: {
        default:
          'nx:[padding:var(--nx-card-padding)] nx:[gap:var(--nx-card-gap)]',
        none: 'nx:[padding:0] nx:[gap:0]',
      },
    },
    defaultVariants: { padding: 'default' },
  }
);
type CardContentProps = React.ComponentProps<'div'> & {
  padding?: 'default' | 'none';
};
/**
 * A column of content with the card inset and gap. Use `none` to remove both,
 * so CardRows run edge to edge.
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
