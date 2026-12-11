'use client';

import * as React from 'react';

import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';

import { cn } from '../../lib/cn.ts';

const cardVariants = cva(
  'nx:flex nx:[min-width:0] nx:flex-col nx:[gap:16px] nx:[padding:20px] nx:[border-radius:var(--nx-radius-panel)] nx:[color:var(--nx-color-foreground)] nx:[font:var(--nx-typography-font-body)]',
  {
    variants: {
      variant: {
        frame: 'nx:[background:var(--nx-color-container)] nx:[border:0]',
        panel:
          'nx:[background:var(--nx-color-background)] nx:[border:1px_solid_var(--nx-color-border-hairline)]',
      },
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

type CardTitleProps = React.ComponentProps<'h3'> & { asChild?: boolean };
function CardTitle({ asChild = false, className, ...props }: CardTitleProps) {
  const Comp = asChild ? Slot : 'h3';
  return (
    <Comp
      data-slot="card-title"
      className={cn(
        'nx:[margin:0] nx:[min-width:0] nx:[overflow-wrap:anywhere] nx:[font-size:calc(var(--nx-typography-size-lg)*var(--nx-ui-scale))] nx:[font-weight:600] nx:[line-height:var(--nx-typography-line-height-tight)]',
        className
      )}
      {...props}
    />
  );
}

const cardContentVariants = cva(
  'nx:flex nx:[min-width:0] nx:flex-col nx:[gap:12px]',
  {
    variants: { padding: { default: '', none: 'nx:[gap:0]' } },
    defaultVariants: { padding: 'default' },
  }
);
type CardContentProps = React.ComponentProps<'div'> & {
  padding?: 'default' | 'none';
};
/**
 * A column of content with a 12px gap. Use `none` to remove the gap, so
 * CardRows sit flush with each other inside the card's padding.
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
      className={cn(
        'nx:flex nx:[min-width:0] nx:flex-col nx:[gap:4px]',
        className
      )}
      {...props}
    />
  );
}

type CardDescriptionProps = React.ComponentProps<'p'>;
function CardDescription({ className, ...props }: CardDescriptionProps) {
  return (
    <p
      data-slot="card-description"
      className={cn(
        'nx:[margin:0] nx:[color:var(--nx-color-muted-foreground)] nx:[overflow-wrap:anywhere]',
        className
      )}
      {...props}
    />
  );
}

type CardActionProps = React.ComponentProps<'div'>;
function CardAction({ className, ...props }: CardActionProps) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        'nx:flex nx:flex-wrap nx:items-center nx:[gap:8px]',
        className
      )}
      {...props}
    />
  );
}

type CardFooterProps = React.ComponentProps<'div'>;
function CardFooter({ className, ...props }: CardFooterProps) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        'nx:flex nx:flex-wrap nx:items-center nx:[gap:8px]',
        className
      )}
      {...props}
    />
  );
}

type CardMetaProps = React.ComponentProps<'span'>;
function CardMeta({ className, ...props }: CardMetaProps) {
  return (
    <span
      data-slot="card-meta"
      className={cn(
        'nx:[color:var(--nx-color-muted-foreground-subtle)]',
        className
      )}
      {...props}
    />
  );
}

type CardRowProps = React.ComponentProps<'div'>;
function CardRow({ className, ...props }: CardRowProps) {
  return (
    <div
      data-slot="card-row"
      className={cn(
        'nx:flex nx:flex-wrap nx:items-center nx:justify-between nx:[gap:8px] nx:[padding-block:12px] nx:[border-bottom:1px_solid_var(--nx-color-border-hairline)] nx:last:[border-bottom:0]',
        className
      )}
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
