'use client';

import { DEFAULT_NXDS_APPEARANCE } from '@nxds/core';
import { NxdsAppearanceProvider } from '@nxds/react/appearance';

import { SodiumTokenBackfill } from './sodium-token-backfill';
import { useBackfillPreview } from './use-backfill-preview';

export function SodiumTokenPreview() {
  const { experiment, content } = useBackfillPreview();
  const { appearance } = experiment;
  // Sodium's UI control starts at 12px; nxds's scale starts at 14px with a 12px xs role.
  const tokenAppearance = {
    ...appearance,
    prefs: {
      ...appearance.prefs,
      uiFontSize:
        (appearance.prefs.uiFontSize / 12) *
        DEFAULT_NXDS_APPEARANCE.prefs.uiFontSize,
    },
  };

  return (
    <NxdsAppearanceProvider state={tokenAppearance} storageKey={false}>
      <main
        aria-label="Sodium layout with nxds tokens"
        data-density={appearance.density}
        data-radius={appearance.corners}
        data-shadow={appearance.elevation}
        data-borderwidth={appearance.stroke}
        className="nx:flex nx:min-h-svh nx:justify-center nx:bg-background nx:px-4 nx:py-12 nx:text-foreground"
      >
        <div
          ref={content}
          className="nx:flex nx:w-full nx:justify-center nx:self-start"
        >
          <SodiumTokenBackfill
            data={experiment.data}
            width={experiment.width}
            spacing={experiment.spacing}
            elevated={appearance.elevation !== 'flat'}
            reduceMotion={appearance.prefs.reduceMotion}
            motionDuration={experiment.motionDuration}
          />
        </div>
      </main>
    </NxdsAppearanceProvider>
  );
}
