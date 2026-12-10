'use client';

import { useEffect, useState } from 'react';

import { Button, Label, Switch } from '@nxds/react';

import { PageHeading } from '../../page-heading';
import { PlaygroundViewNav } from '../../playground-view-nav';
import { WorkspaceLayout } from '../../workspace-layout';
import { ProductExampleNav } from '../product-example-nav';
import {
  ProductGroup,
  ProductNumberField,
  ProductSelect,
  ProductTextField,
} from '../product-fields';

import {
  advanceQuartz,
  defaultQuartz,
  QUARTZ_STORAGE_KEY,
  type QuartzExperiment,
  readQuartz,
} from './model';
import { QuartzFrame } from './quartz-frame';

const findings = [
  [
    'Typography',
    'Geist via nxds font settings; 12/14px size tokens.',
    '13px/18px metadata, 340/380 weights and 14px/16px labels remain local.',
    'Repeats Sodium’s 13px need and Lime’s custom type rhythm.',
  ],
  [
    'Panel frames',
    'Card, spacing tokens, 6px/4px radii and border roles.',
    '10px outer radius from 6px + 4px; inset body and overlay edges preserve the frame geometry. Default Card border/shadow are removed.',
    'Decoration opt-outs recur in Sodium and Lime. Nested frames are new here.',
  ],
  [
    'Compact controls',
    'Button, Badge, focus and disabled behavior.',
    '28px actions, 20px version badge, regular-weight labels; local gradient and inset shadows are optional.',
    'Compact sizing repeats Sodium. Signature material repeats Lime, with a different recipe.',
  ],
  [
    'Rollout steps',
    'Spacing, text and status color tokens.',
    'Ordered list, connector and small supplied SVG marks. These describe the workflow.',
    'Connected steps repeat Sodium; a reusable recipe is worth investigating.',
  ],
  [
    'Countdown bar',
    'Public Progress, including its accessible progress semantics.',
    '4px height, square ends and a scoped primary-to-warning token mapping for the fill.',
    'Unlike Sodium’s segmented bar or Lime’s savings meter, the existing component fits without an internal selector.',
  ],
  [
    'Palette',
    'Surface, text, border, primary-subtle, warning and error roles.',
    'Reference has three ink levels; the token version maps secondary text to foreground and tertiary to muted.',
    'Exact palette differences occur in all three. No evidence yet for new global color roles.',
  ],
];

export function QuartzWorkspace() {
  const [experiment, setExperiment] = useState<QuartzExperiment | null>(null);
  const [saved, setSaved] = useState(true);
  useEffect(() => {
    try {
      const stored = localStorage.getItem(QUARTZ_STORAGE_KEY);
      setExperiment(
        stored
          ? (readQuartz(JSON.parse(stored)) ?? defaultQuartz())
          : defaultQuartz()
      );
    } catch {
      setExperiment(defaultQuartz());
      setSaved(false);
    }
  }, []);
  function change(next: QuartzExperiment) {
    const valid = readQuartz(next);
    if (!valid) return;
    setExperiment(valid);
    try {
      localStorage.setItem(QUARTZ_STORAGE_KEY, JSON.stringify(valid));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }
  function reset() {
    change({
      ...defaultQuartz(),
      mode: experiment?.mode ?? 'light',
      reset: (experiment?.reset ?? 0) + 1,
    });
  }
  function advance() {
    if (experiment) change(advanceQuartz(experiment));
  }

  const panel = experiment ? (
    <div className="nx:space-y-4">
      <ProductGroup title="Appearance" open>
        <ProductSelect
          label="Mode"
          value={experiment.mode}
          options={[
            { value: 'light', label: 'Light' },
            { value: 'dark', label: 'Dark' },
          ]}
          onChange={(mode) => change({ ...experiment, mode })}
        />
        <Label className="nx:flex nx:items-center nx:justify-between nx:gap-3">
          Button material
          <Switch
            checked={experiment.material}
            onCheckedChange={(material) => change({ ...experiment, material })}
          />
        </Label>
        <p className="nx:typography-body-small nx:text-muted-foreground">
          Turn off the local gradient and inset shadows. Geometry stays the
          same.
        </p>
      </ProductGroup>
      <ProductGroup title="Example data" open>
        <ProductTextField
          label="Prompt title"
          value={experiment.title}
          onChange={(title) => change({ ...experiment, title })}
        />
        <ProductTextField
          label="Description"
          value={experiment.description}
          onChange={(description) => change({ ...experiment, description })}
        />
        <ProductSelect
          label="Rollout state"
          value={experiment.state}
          options={[
            { value: 'paused', label: 'Paused' },
            { value: 'running', label: 'Running' },
            { value: 'rolled-back', label: 'Rolled back' },
          ]}
          onChange={(state) => change({ ...experiment, state, error: false })}
        />
        <ProductNumberField
          label="Seconds remaining"
          value={experiment.seconds}
          min={0}
          max={1800}
          onChange={(seconds) => change({ ...experiment, seconds })}
        />
      </ProductGroup>
      <ProductGroup title="Behavior checks" open>
        <Button
          variant="outline"
          disabled={experiment.state !== 'paused'}
          onClick={advance}
        >
          Advance 30 seconds
        </Button>
        <Label className="nx:flex nx:items-center nx:justify-between nx:gap-3">
          Simulate error
          <Switch
            checked={experiment.simulateError}
            onCheckedChange={(simulateError) =>
              change({ ...experiment, simulateError, error: false })
            }
          />
        </Label>
        <p className="nx:typography-body-small nx:text-muted-foreground">
          Time is frozen for comparison. Advance it manually to test automatic
          rollback. All actions are local simulations.
        </p>
      </ProductGroup>
    </div>
  ) : (
    <p>Loading Quartz…</p>
  );

  return (
    <WorkspaceLayout
      panelTitle="Customize Quartz"
      panelDescription="Change both examples together."
      aside={panel}
      sheetTrigger={<Button variant="outline">Customize Quartz</Button>}
    >
      <PlaygroundViewNav />
      <ProductExampleNav current="quartz" />
      <div className="nx:space-y-6">
        <header className="nx:flex nx:flex-wrap nx:items-start nx:justify-between nx:gap-4">
          <div className="nx:space-y-2">
            <PageHeading>Quartz · Prompt release</PageHeading>
            <p className="nx:text-muted-foreground">
              Same composition. Reference palette versus nxds tokens.
            </p>
          </div>
          <Button variant="outline" disabled={!experiment} onClick={reset}>
            Reset to Quartz
          </Button>
        </header>
        <p className="nx:typography-body-small nx:text-muted-foreground">
          Font difference: Quartz’s exact faces require a separate license. Both
          local previews use bundled Geist. Panel structure and spacing follow
          the reference; glyphs and text wrapping can differ.
        </p>
        <section
          aria-labelledby="quartz-reference-title"
          className="nx:overflow-hidden nx:rounded-lg nx:border-default nx:border-border-default"
        >
          <div className="nx:space-y-1 nx:border-b-default nx:border-border-default nx:px-4 nx:py-3">
            <h2
              id="quartz-reference-title"
              className="nx:m-0 nx:typography-label-default"
            >
              Quartz reference palette · Geist
            </h2>
            <p className="nx:typography-body-small nx:text-muted-foreground">
              Local reproduction. Countdown is frozen; actions use a local
              fixture.
            </p>
          </div>
          {experiment && (
            <QuartzFrame experiment={experiment} reference onChange={change} />
          )}
        </section>
        <section
          aria-labelledby="quartz-nxds-title"
          className="nx:overflow-hidden nx:rounded-lg nx:border-default nx:border-border-default"
        >
          <div className="nx:space-y-1 nx:border-b-default nx:border-border-default nx:px-4 nx:py-3">
            <h2
              id="quartz-nxds-title"
              className="nx:m-0 nx:typography-label-default"
            >
              Quartz layout · nxds tokens
            </h2>
            <p className="nx:typography-body-small nx:text-muted-foreground">
              Same data, font and geometry. Native token colors; local frame and
              button recipes.
            </p>
          </div>
          {experiment && (
            <QuartzFrame
              experiment={experiment}
              reference={false}
              onChange={change}
            />
          )}
        </section>
        <section aria-label="Quartz findings" className="nx:space-y-3">
          <h2 className="nx:typography-heading-xsmall">
            What stays local, and what repeats?
          </h2>
          <div className="nx:overflow-x-auto">
            <table className="nx:w-full nx:typography-body-small">
              <thead>
                <tr className="nx:text-left">
                  {[
                    'Part',
                    'Reuse',
                    'Local override / why',
                    'Across the tests',
                  ].map((title) => (
                    <th scope="col" className="nx:p-3" key={title}>
                      {title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {findings.map((row) => (
                  <tr key={row[0]}>
                    {row.map((cell, i) =>
                      i === 0 ? (
                        <th
                          scope="row"
                          className="nx:p-3 nx:text-left"
                          key={cell}
                        >
                          {cell}
                        </th>
                      ) : (
                        <td className="nx:p-3" key={cell}>
                          {cell}
                        </td>
                      )
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="nx:typography-body-small nx:text-muted-foreground">
            Strongest repeated candidates: typography recipes, compact component
            sizing, and easier decoration overrides. Keep product composition
            and signature materials local. Core nxds is unchanged.
          </p>
        </section>
        <footer className="nx:flex nx:flex-wrap nx:justify-between nx:gap-3 nx:typography-body-small nx:text-muted-foreground">
          <p role="status">
            {saved
              ? 'Quartz changes are remembered separately in this browser.'
              : 'Changes work here, but could not be saved in this browser.'}
          </p>
          <a
            href="https://design.how/systems/quartz#prompt-release"
            target="_blank"
            rel="noreferrer"
            className="nx:text-primary-subtle-foreground nx:underline"
          >
            Quartz reference ↗
          </a>
        </footer>
      </div>
    </WorkspaceLayout>
  );
}
