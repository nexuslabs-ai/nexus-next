import { useState } from 'react';

import type { NxdsAppearancePrefs } from '@nxds/core/preferences';
import { ArrowRightIcon } from '@phosphor-icons/react/ssr';

import { Button, type ButtonProps } from '@/components/button/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/dialog/dialog';
import { LookScope } from '@/looks/look-scope';

const variants = [
  'default',
  'secondary',
  'ghost',
  'destructive',
  'error',
  'outline',
  'dashed',
  'link',
] as const;
const states = [
  'rest',
  'hover',
  'pressed',
  'focus',
  'disabled',
  'pending',
] as const;
const sizes = ['sm', 'default', 'lg', 'icon-sm', 'icon', 'icon-lg'] as const;

export function ButtonProof({
  preferences,
}: {
  preferences: Partial<NxdsAppearancePrefs>;
}) {
  const [size, setSize] = useState<NonNullable<ButtonProps['size']>>('default');
  const [pending, setPending] = useState(false);
  const icon = size.startsWith('icon');
  return (
    <section
      aria-label="Button recipe proof"
      className="nx:mx-auto nx:[max-width:1100px]"
    >
      <header className="nx:[padding:24px]">
        <h2>One Button recipe, every instance</h2>
        <p>
          Four source variants and four reviewed extensions. Hover, pressed and
          focus columns pin visual states; the rest column responds to real
          input.
        </p>
        <label htmlFor="button-proof-size">Button size </label>
        <select
          id="button-proof-size"
          value={size}
          onChange={(event) =>
            setSize(event.target.value as NonNullable<ButtonProps['size']>)
          }
        >
          {sizes.map((value) => (
            <option key={value}>{value}</option>
          ))}
        </select>
        {' · '}
        <a href="/phase-2-design-review.md" target="_blank" rel="noreferrer">
          Read the derived-variant review
        </a>
      </header>
      {(['light', 'dark'] as const).map((mode) => (
        <LookScope key={mode} mode={mode} preferences={preferences}>
          <div data-gallery-mode={mode} className="nx:[padding:24px]">
            <h3>
              {mode === 'light' ? 'Light' : 'Dark'} / {size}
            </h3>
            {variants.map((variant, index) => (
              <article
                key={variant}
                data-proof-variant={variant}
                className="nx:[margin-block:24px]"
              >
                <p className="nx:[margin:0_0_8px]">
                  {variant} <small>— {index < 4 ? 'source' : 'derived'}</small>
                </p>
                <div className="nx:grid nx:[grid-template-columns:repeat(auto-fit,minmax(130px,1fr))] nx:[gap:16px]">
                  {states.map((state) => (
                    <div
                      key={state}
                      className="nx:flex nx:flex-col nx:items-start nx:[gap:8px] nx:[min-width:0]"
                    >
                      <small>{state}</small>
                      <Button
                        variant={variant}
                        size={size}
                        disabled={state === 'disabled'}
                        loading={state === 'pending'}
                        data-proof-state={state}
                        data-force-hover={state === 'hover' ? '' : undefined}
                        data-force-active={state === 'pressed' ? '' : undefined}
                        data-force-focus={state === 'focus' ? '' : undefined}
                        aria-label={icon ? `${variant} action` : undefined}
                      >
                        {icon ? <ArrowRightIcon /> : 'Continue'}
                      </Button>
                    </div>
                  ))}
                </div>
              </article>
            ))}
            <div className="nx:flex nx:flex-wrap nx:items-center nx:[gap:16px]">
              <Button
                data-proof="pending-toggle"
                loading={pending}
                startIcon={<ArrowRightIcon />}
                onClick={() => setPending(true)}
              >
                Save changes
              </Button>
              <button onClick={() => setPending(false)}>Reset pending</button>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="secondary">Open Button proof dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogTitle>Shared Button recipe</DialogTitle>
                  <DialogDescription>
                    Dialog retains its inherited appearance. Its actions use the
                    same Button recipe.
                  </DialogDescription>
                  <DialogClose asChild>
                    <Button data-proof="portal-button">Done</Button>
                  </DialogClose>
                </DialogContent>
              </Dialog>
            </div>
            <div className="nx:[width:220px] nx:[max-width:100%] nx:[margin-top:24px]">
              <Button data-proof="long-label">
                Save all changes to the production configuration
              </Button>
            </div>
          </div>
        </LookScope>
      ))}
    </section>
  );
}
