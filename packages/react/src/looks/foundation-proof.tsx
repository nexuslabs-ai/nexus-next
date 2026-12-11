import { useId, useState } from 'react';

import type { LookMode, NxdsAppearancePrefs } from '@nxds/core/preferences';
import * as DialogPrimitive from '@radix-ui/react-dialog';

import {
  Dialog,
  DialogClose,
  DialogPortal,
  DialogTrigger,
} from '../components/dialog/dialog';

import {
  controlGeometry,
  foundationSamples,
  sodiumTypography,
} from './foundation-classes';
import { LookScope } from './look-scope';

const proofAction = `${foundationSamples.edge} nx:[padding:8px_12px] nx:[font:inherit] nx:[color:inherit] nx:[background:transparent]`;

/** A diagnostic surface: samples values without claiming complete Sodium components. */
export function FoundationProof({
  initialMode = 'dark',
  initialOpen = false,
  preferences = {},
}: {
  initialMode?: LookMode;
  initialOpen?: boolean;
  preferences?: Partial<NxdsAppearancePrefs>;
}) {
  const [mode, setMode] = useState(initialMode);
  const id = useId();
  const toggleMode = () =>
    setMode((current) => (current === 'dark' ? 'light' : 'dark'));

  return (
    <LookScope
      mode={mode}
      preferences={preferences}
      className="nx:[padding:24px]"
    >
      <h2 className={`nx:[margin:0] ${sodiumTypography.header}`}>
        {initialMode === 'dark' ? 'Dark' : 'Light'} scope
      </h2>
      <p className={sodiumTypography.caption}>
        Foundation samples · component recipes pending
      </p>
      <div className="nx:grid nx:[gap:12px]">
        <div
          className={`${foundationSamples.card} ${foundationSamples.edge} nx:[padding:12px]`}
          data-proof="panel"
        >
          Panel
        </div>
        <div
          className={`${foundationSamples.well} ${foundationSamples.edge} nx:[padding:12px]`}
          data-proof="well"
        >
          Well
        </div>
        <label htmlFor={id} className={sodiumTypography.label}>
          Field value
        </label>
        <input
          id={id}
          aria-label={`${initialMode} field value`}
          defaultValue="sessions-rollup"
          className={`${foundationSamples.input} ${foundationSamples.edge} ${sodiumTypography.field} ${controlGeometry.default} nx:[min-width:0] nx:w-full nx:[padding:0_10px]`}
        />
        <div className="nx:flex nx:flex-wrap nx:items-center nx:[gap:8px]">
          <span
            data-proof="control-sm"
            className={`${foundationSamples.button} ${sodiumTypography['label-sm']} ${controlGeometry.sm} nx:inline-flex nx:items-center nx:[padding:0_10px]`}
          >
            26
          </span>
          <span
            data-proof="control-default"
            className={`${foundationSamples.button} ${sodiumTypography.label} ${controlGeometry.default} nx:inline-flex nx:items-center nx:[padding:0_12px]`}
          >
            32
          </span>
          <span
            data-proof="control-lg"
            className={`${foundationSamples.button} ${sodiumTypography['label-lg']} ${controlGeometry.lg} nx:inline-flex nx:items-center nx:[padding:0_16px]`}
          >
            36
          </span>
        </div>
        <code data-proof="code" className={sodiumTypography.code}>
          select * from sessions;
        </code>
        <span
          data-proof="motion"
          className="nx:[transition:color_var(--nx-sodium-dur-state)] nx:before:[transition:opacity_var(--nx-sodium-dur-state)]"
        >
          Explicit motion preference
        </span>
        <div className="nx:flex nx:flex-wrap nx:[gap:8px]">
          <button type="button" className={proofAction} onClick={toggleMode}>
            Switch scope mode
          </button>
          <Dialog defaultOpen={initialOpen}>
            <DialogTrigger asChild>
              <button type="button" className={proofAction}>
                Open scoped dialog
              </button>
            </DialogTrigger>
            <DialogPortal>
              <DialogPrimitive.Overlay
                data-proof="overlay"
                className={`${foundationSamples.overlay} nx:fixed nx:[inset:0] nx:[z-index:50]`}
              />
              <DialogPrimitive.Content
                data-proof="dialog"
                className={`${foundationSamples.dialog} ${foundationSamples.edge} nx:fixed nx:top-1/2 nx:left-1/2 nx:-translate-x-1/2 nx:-translate-y-1/2 nx:[z-index:50] nx:[width:min(480px,calc(100vw_-_32px))] nx:[max-height:calc(100svh_-_64px)] nx:overflow-auto nx:[padding:24px]`}
              >
                <DialogPrimitive.Title
                  className={`nx:[margin:0] ${sodiumTypography.header}`}
                >
                  Scoped dialog proof
                </DialogPrimitive.Title>
                <DialogPrimitive.Description
                  className={sodiumTypography['body-sm']}
                >
                  These are Sodium foundation values. The finished Dialog recipe
                  belongs to Phase 4.
                </DialogPrimitive.Description>
                <label
                  htmlFor={`${id}-dialog`}
                  className={sodiumTypography.label}
                >
                  Draft name
                </label>
                <input
                  id={`${id}-dialog`}
                  defaultValue="Keep this draft"
                  className={`${foundationSamples.input} ${foundationSamples.edge} ${sodiumTypography.field} ${controlGeometry.default} nx:block nx:w-full nx:[margin-block:12px] nx:[padding:0_10px]`}
                />
                <div className="nx:flex nx:flex-wrap nx:[gap:8px]">
                  <button
                    type="button"
                    className={proofAction}
                    onClick={toggleMode}
                  >
                    Switch dialog mode
                  </button>
                  <DialogClose asChild>
                    <button type="button" className={proofAction}>
                      Done
                    </button>
                  </DialogClose>
                </div>
              </DialogPrimitive.Content>
            </DialogPortal>
          </Dialog>
        </div>
      </div>
    </LookScope>
  );
}
