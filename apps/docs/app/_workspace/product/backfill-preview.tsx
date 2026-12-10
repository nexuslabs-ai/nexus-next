'use client';

import { NxdsAppearanceProvider } from '@nxds/react/appearance';

import { Backfill } from '@/blocks/jobs/backfill/backfill';

import { useBackfillPreview } from './use-backfill-preview';

const DENSITY_SCALE = {
  tight: 0.8,
  compact: 0.9,
  default: 1,
  comfortable: 1.1,
  relaxed: 1.2,
  spacious: 1.3,
};

export function BackfillPreview() {
  const { experiment, content } = useBackfillPreview();

  const { appearance, data } = experiment;
  const palette = experiment.palettes[appearance.mode];

  return (
    <NxdsAppearanceProvider state={appearance} storageKey={false}>
      <main
        aria-label="Backfill example"
        data-density={appearance.density}
        data-radius={appearance.corners}
        data-shadow={appearance.elevation}
        data-borderwidth={appearance.stroke}
        className="nx:flex nx:min-h-svh nx:justify-center nx:px-4 nx:py-12"
        style={{ background: palette.page, color: palette.text }}
      >
        <div
          ref={content}
          className="nx:flex nx:w-full nx:justify-center nx:self-start"
        >
          <Backfill
            data={data}
            palette={palette}
            font={appearance.prefs.uiFont}
            headingFont={
              appearance.prefs.headingFont ?? appearance.prefs.uiFont
            }
            codeFont={appearance.prefs.codeFont}
            fontSize={appearance.prefs.uiFontSize}
            codeFontSize={appearance.prefs.codeFontSize}
            width={experiment.width}
            elevated={appearance.elevation !== 'flat'}
            spacing={experiment.spacing * DENSITY_SCALE[appearance.density]}
            reduceMotion={appearance.prefs.reduceMotion}
            motionDuration={experiment.motionDuration}
          />
        </div>
      </main>
    </NxdsAppearanceProvider>
  );
}
