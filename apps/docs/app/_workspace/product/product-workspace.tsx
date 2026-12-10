'use client';

import { useEffect, useRef, useState } from 'react';

import { Button } from '@nxds/react';

import { PageHeading } from '../page-heading';
import { PlaygroundViewNav } from '../playground-view-nav';
import { WorkspaceLayout } from '../workspace-layout';

import {
  PREVIEW_CHANNEL,
  PREVIEW_PATH,
  PRODUCT_STORAGE_KEY,
  type ProductExperiment,
  readExperiment,
  sodiumExperiment,
} from './experiment';
import { NxdsBackfill } from './nxds-backfill';
import { ProductControls } from './product-controls';
import { ProductExampleNav } from './product-example-nav';
import { TokenPreviewFrame } from './token-preview-frame';

export function ProductWorkspace() {
  const [experiment, setExperiment] = useState<ProductExperiment | null>(null);
  const [storageAvailable, setStorageAvailable] = useState(true);
  const [ready, setReady] = useState(false);
  const [height, setHeight] = useState(640);
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(PRODUCT_STORAGE_KEY);
      setExperiment(
        saved
          ? (readExperiment(JSON.parse(saved)) ?? sodiumExperiment())
          : sodiumExperiment()
      );
    } catch {
      setExperiment(sodiumExperiment());
      setStorageAvailable(false);
    }
  }, []);

  useEffect(() => {
    if (!experiment) return;
    function receive(event: MessageEvent) {
      if (
        event.origin !== location.origin ||
        event.source !== frame.current?.contentWindow ||
        event.data?.channel !== PREVIEW_CHANNEL
      )
        return;
      if (event.data.type === 'ready') {
        frame.current?.contentWindow?.postMessage(
          { channel: PREVIEW_CHANNEL, type: 'state', experiment },
          location.origin
        );
      }
      if (event.data.type === 'rendered') setReady(true);
      if (
        event.data.type === 'size' &&
        typeof event.data.height === 'number' &&
        Number.isFinite(event.data.height)
      )
        setHeight(Math.max(640, Math.min(5000, event.data.height)));
    }
    window.addEventListener('message', receive);
    frame.current?.contentWindow?.postMessage(
      { channel: PREVIEW_CHANNEL, type: 'state', experiment },
      location.origin
    );
    return () => window.removeEventListener('message', receive);
  }, [experiment]);

  function change(next: ProductExperiment) {
    const validated = readExperiment(next);
    if (!validated) return;
    setExperiment(validated);
    try {
      localStorage.setItem(PRODUCT_STORAGE_KEY, JSON.stringify(validated));
      setStorageAvailable(true);
    } catch {
      setStorageAvailable(false);
    }
  }

  function reset() {
    change(sodiumExperiment(experiment?.appearance.mode));
  }

  function connect() {
    frame.current?.contentWindow?.postMessage(
      { channel: PREVIEW_CHANNEL, type: 'connect' },
      location.origin
    );
  }

  const panel = experiment ? (
    <ProductControls experiment={experiment} onChange={change} />
  ) : (
    <p>Loading your experiment…</p>
  );

  return (
    <WorkspaceLayout
      panelTitle="Customize example"
      panelDescription="Change the appearance and values of this example."
      aside={panel}
      sheetTrigger={<Button variant="outline">Customize example</Button>}
    >
      <PlaygroundViewNav />
      <ProductExampleNav current="sodium" />
      <div className="nx:space-y-6">
        <header className="nx:flex nx:flex-wrap nx:items-start nx:justify-between nx:gap-4">
          <div className="nx:space-y-2">
            <p className="nx:typography-label-small nx:text-muted-foreground">
              SODIUM / 01
            </p>
            <PageHeading>A backfill</PageHeading>
            <p className="nx:max-w-xl nx:text-muted-foreground">
              A running job, its progress, and the steps behind it. Make it
              yours.
            </p>
          </div>
          <Button variant="outline" onClick={reset} disabled={!experiment}>
            Reset to Sodium
          </Button>
        </header>
        <div className="nx:overflow-hidden nx:rounded-lg nx:border-default nx:border-border-default">
          <div className="nx:flex nx:flex-wrap nx:items-center nx:justify-between nx:gap-3 nx:border-b-default nx:border-border-default nx:px-4 nx:py-3">
            <span className="nx:typography-label-small">Live preview</span>
            <div className="nx:flex nx:gap-2">
              {(['light', 'dark'] as const).map((mode) => (
                <Button
                  key={mode}
                  size="sm"
                  variant={
                    experiment?.appearance.mode === mode ? 'secondary' : 'ghost'
                  }
                  aria-pressed={experiment?.appearance.mode === mode}
                  disabled={!experiment}
                  onClick={() =>
                    experiment &&
                    change({
                      ...experiment,
                      appearance: { ...experiment.appearance, mode },
                    })
                  }
                >
                  {mode === 'light' ? 'Light' : 'Dark'}
                </Button>
              ))}
            </div>
          </div>
          <div
            className="nx:relative"
            style={{
              background: experiment?.palettes[experiment.appearance.mode].page,
            }}
          >
            {!ready && (
              <p
                role="status"
                className="nx:absolute nx:inset-x-0 nx:top-8 nx:text-center nx:text-muted-foreground"
              >
                Preparing preview…
              </p>
            )}
            {experiment && (
              <iframe
                ref={frame}
                title="Sodium backfill preview"
                src={PREVIEW_PATH}
                onLoad={connect}
                className="nx:block nx:w-full nx:border-0"
                style={{ height, visibility: ready ? 'visible' : 'hidden' }}
              />
            )}
          </div>
        </div>
        <section
          aria-labelledby="nxds-preview-title"
          className="nx:overflow-hidden nx:rounded-lg nx:border-default nx:border-border-default"
        >
          <div className="nx:space-y-1 nx:border-b-default nx:border-border-default nx:px-4 nx:py-3">
            <h2
              id="nxds-preview-title"
              className="nx:m-0 nx:typography-label-small"
            >
              nxds component defaults
            </h2>
            <p className="nx:m-0 nx:typography-body-small nx:text-muted-foreground">
              Same run, using nxds components and tokens. Example controls
              update both previews. This version follows the site theme.
            </p>
          </div>
          <div className="nx:flex nx:justify-center nx:bg-background nx:px-4 nx:py-12 nx:text-foreground">
            {experiment && <NxdsBackfill data={experiment.data} />}
          </div>
        </section>
        <section
          aria-labelledby="sodium-tokens-title"
          className="nx:overflow-hidden nx:rounded-lg nx:border-default nx:border-border-default"
        >
          <div className="nx:space-y-1 nx:border-b-default nx:border-border-default nx:px-4 nx:py-3">
            <h2
              id="sodium-tokens-title"
              className="nx:m-0 nx:typography-label-small"
            >
              Sodium layout · nxds tokens
            </h2>
            <p className="nx:m-0 nx:typography-body-small nx:text-muted-foreground">
              Same layout, width, run data and mode as Sodium. Colors come from
              nxds; palette overrides stay in the first preview.
            </p>
          </div>
          {experiment && <TokenPreviewFrame experiment={experiment} />}
          <div className="nx:space-y-3 nx:border-t-default nx:border-border-default nx:p-4 nx:typography-body-small">
            <p>
              <strong>From tokens:</strong> colors, mono font, base type size,
              spacing, borders, corners and progress transition.
            </p>
            <details>
              <summary className="nx:cursor-pointer nx:typography-label-small">
                What still needs local styling — and why
              </summary>
              <ul className="nx:mt-3 nx:space-y-2 nx:pl-4">
                <li>
                  <strong>Type recipe:</strong> regular mono labels compose
                  existing tokens. The exact 13px title/value, .06em tracking
                  and 14px tab line height still need local adjustments; no
                  existing composite matches them.
                </li>
                <li>
                  <strong>38px header and 26px action:</strong> preserve
                  Sodium’s proportions. The smallest existing Button is 32px.
                  Step height uses the existing spacing-8 token.
                </li>
                <li>
                  <strong>Segmented bar and connected steps:</strong> custom
                  markup and masking remain; segment sizes and connectors now
                  use spacing/border tokens. These are block patterns, not
                  missing color tokens.
                </li>
                <li>
                  <strong>Status marks and motion:</strong> reuse Sodium’s small
                  pixel geometry, scramble/reveal choreography and
                  animation-cycle control. These are custom effects, not shared
                  nxds components.
                </li>
                <li>
                  <strong>No shadow / no button scale:</strong> explicit recipe
                  overrides preserve the flat panel. Hover now uses nxds state
                  colors instead of Sodium’s white gradient.
                </li>
                <li>
                  <strong>
                    Width, spacing multiplier and 22rem wrapping rule:
                  </strong>{' '}
                  retained example controls/layout decisions. Density uses nxds
                  spacing directly, so non-default densities may differ from
                  Sodium’s multiplier.
                </li>
              </ul>
            </details>
            <p className="nx:text-muted-foreground">
              This version uses the Code font and scales its type with UI font
              size. Separate heading/code sizes stay in the first preview.
              Commit Mono is a supplied font asset, not a built-in nxds font.
              Exact palette and hover matching are intentionally not preserved.
            </p>
          </div>
        </section>
        <div className="nx:flex nx:flex-wrap nx:justify-between nx:gap-2 nx:typography-body-small nx:text-muted-foreground">
          <p role="status">
            {storageAvailable
              ? 'Your changes are remembered in this browser.'
              : 'Changes work here, but could not be saved in this browser.'}
          </p>
          <a
            href="https://design.how/systems/sodium"
            target="_blank"
            rel="noreferrer"
            className="nx:text-primary-subtle-foreground nx:underline"
          >
            Sodium reference ↗
          </a>
        </div>
        <p className="nx:typography-body-small nx:text-muted-foreground">
          Visual playground: use the controls to change the run. Automatic
          progress and Pause/Resume come next.
        </p>
      </div>
    </WorkspaceLayout>
  );
}
