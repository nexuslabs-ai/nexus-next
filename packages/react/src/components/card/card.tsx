'use client';

import * as React from 'react';

import { Slot } from '@radix-ui/react-slot';

import { cn } from '../../lib/utils';

import { CardVisualContext } from './card-visual-context';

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
  const visual = React.useContext(CardVisualContext);
  const Comp = asChild ? Slot : 'div';
  return (
    <Comp
      data-slot="card"
      data-variant={variant}
      className={cn(visual.parts.root, visual.variants[variant], className)}
      {...props}
    />
  );
}
type CardTitleProps = React.ComponentProps<'h3'> & { asChild?: boolean };
function CardTitle({ asChild = false, className, ...props }: CardTitleProps) {
  const visual = React.useContext(CardVisualContext);
  const Comp = asChild ? Slot : 'h3';
  return (
    <Comp
      data-slot="card-title"
      className={cn(visual.parts.title, className)}
      {...props}
    />
  );
}
type CardContentProps = React.ComponentProps<'div'> & {
  padding?: 'default' | 'none';
};
/** Consecutive bodies divide themselves. Use none for edge-to-edge CardRows. */
function CardContent({
  className,
  padding = 'default',
  ...props
}: CardContentProps) {
  const visual = React.useContext(CardVisualContext);
  return (
    <div
      data-slot="card-content"
      data-padding={padding}
      className={cn(visual.parts.content, visual.padding[padding], className)}
      {...props}
    />
  );
}

type CardHeaderProps = React.ComponentProps<'div'>;
function CardHeader({ className, ...props }: CardHeaderProps) {
  const visual = React.useContext(CardVisualContext);
  return (
    <div
      data-slot="card-header"
      className={cn(visual.parts.header, className)}
      {...props}
    />
  );
}

type CardDescriptionProps = React.ComponentProps<'p'>;
function CardDescription({ className, ...props }: CardDescriptionProps) {
  const visual = React.useContext(CardVisualContext);
  return (
    <p
      data-slot="card-description"
      className={cn(visual.parts.description, className)}
      {...props}
    />
  );
}

type CardActionProps = React.ComponentProps<'div'>;
function CardAction({ className, ...props }: CardActionProps) {
  const visual = React.useContext(CardVisualContext);
  return (
    <div
      data-slot="card-action"
      className={cn(visual.parts.action, className)}
      {...props}
    />
  );
}

type CardFooterProps = React.ComponentProps<'div'>;
function CardFooter({ className, ...props }: CardFooterProps) {
  const visual = React.useContext(CardVisualContext);
  return (
    <div
      data-slot="card-footer"
      className={cn(visual.parts.footer, className)}
      {...props}
    />
  );
}

type CardMetaProps = React.ComponentProps<'span'>;
function CardMeta({ className, ...props }: CardMetaProps) {
  const visual = React.useContext(CardVisualContext);
  return (
    <span
      data-slot="card-meta"
      className={cn(visual.parts.meta, className)}
      {...props}
    />
  );
}

type CardRowProps = React.ComponentProps<'div'>;
function CardRow({ className, ...props }: CardRowProps) {
  const visual = React.useContext(CardVisualContext);
  return (
    <div
      data-slot="card-row"
      className={cn(visual.parts.row, className)}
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
