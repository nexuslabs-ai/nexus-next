'use client';

import { useEffect, useState } from 'react';

import { Button, Label, Switch } from '@nxds/react';

import { PageHeading } from '../../page-heading';
import { PlaygroundViewNav } from '../../playground-view-nav';
import { WorkspaceLayout } from '../../workspace-layout';
import { ProductExampleNav } from '../product-example-nav';
import {
  ProductGroup,
  ProductSelect,
  ProductTextField,
} from '../product-fields';

import { GlazeFrame } from './glaze-frame';
import {
  defaultGlaze,
  GLAZE_STORAGE_KEY,
  type GlazeExperiment,
  readGlaze,
} from './model';

const findings = [
  [
    'Typography',
    'Geist through the nxds font settings; 12px/14px tokens.',
    '13px metadata, 1.35 line height and .02em tracking stay local. Geist substitutes for the licensed reference font.',
    'Custom type rhythm repeats all three tests.',
  ],
  [
    'Nested card',
    'Card, DescriptionList, spacing, surface and border roles.',
    '14px outer / 11px inner radii, 3px frame inset, compact rows and footer geometry. Default Card shadow is removed.',
    'Nested framing repeats Quartz; decoration changes repeat all three.',
  ],
  [
    'Compact actions',
    'Button, native disabled behavior and keyboard focus.',
    '26px pill actions, local label recipe and padding.',
    'Compact sizing repeats Sodium and Quartz.',
  ],
  [
    'Glass finish',
    'Success fill and foreground in the nxds version.',
    'Optional gradient, inset highlights and edge ring. Backdrop blur and animated shine are omitted.',
    'Like Lime glow and Quartz bevels, this is a local material recipe.',
  ],
  [
    'Palette',
    'Semantic background, container, text, border, success and error roles.',
    'Faint dividers use border-hairline; the bubble uses border-default. Exact reference colors still differ.',
    'Exact palette matching needs an owned theme, as Material and Ant demonstrate.',
  ],
  [
    'Behavior',
    'Shared controls and isolated previews; local state remembered in this browser.',
    'Approve, decline, processing fixture and simulated error. No reservation or payment is made.',
    'Interaction belongs to the example, not a global token.',
  ],
];

export function GlazeWorkspace() {
  const [experiment, setExperiment] = useState<GlazeExperiment | null>(null);
  const [saved, setSaved] = useState(true);
  useEffect(() => {
    try {
      const stored = localStorage.getItem(GLAZE_STORAGE_KEY);
      setExperiment(
        stored
          ? (readGlaze(JSON.parse(stored)) ?? defaultGlaze())
          : defaultGlaze()
      );
    } catch {
      setExperiment(defaultGlaze());
      setSaved(false);
    }
  }, []);
  function change(next: GlazeExperiment) {
    const valid = readGlaze(next);
    if (!valid) return;
    setExperiment(valid);
    try {
      localStorage.setItem(GLAZE_STORAGE_KEY, JSON.stringify(valid));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }
  function reset() {
    change({
      ...defaultGlaze(),
      mode: experiment?.mode ?? 'light',
      reset: (experiment?.reset ?? 0) + 1,
    });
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
          label="Venue"
          value={experiment.venue}
          onChange={(venue) => change({ ...experiment, venue })}
        />
        <ProductTextField
          label="When"
          value={experiment.when}
          onChange={(when) => change({ ...experiment, when })}
        />
        <ProductTextField
          label="Deposit"
          value={experiment.deposit}
          onChange={(deposit) => change({ ...experiment, deposit })}
        />
        <ProductSelect
          label="Booking state"
          value={experiment.state}
          options={[
            { value: 'pending', label: 'Awaiting approval' },
            { value: 'processing', label: 'Processing fixture' },
            { value: 'approved', label: 'Approved' },
            { value: 'declined', label: 'Declined' },
          ]}
          onChange={(state) => change({ ...experiment, state, error: false })}
        />
      </ProductGroup>
      <ProductGroup title="Behavior checks" open>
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
          All actions are local simulations. No reservation or payment is made.
          Processing is a frozen fixture you can select above.
        </p>
      </ProductGroup>
    </div>
  ) : (
    <p>Loading Glaze…</p>
  );

  return (
    <WorkspaceLayout
      panelTitle="Customize Glaze"
      panelDescription="Change both examples together."
      aside={panel}
      sheetTrigger={<Button variant="outline">Customize Glaze</Button>}
    >
      <PlaygroundViewNav />
      <ProductExampleNav current="glaze" />
      <div className="nx:space-y-6">
        <header className="nx:flex nx:flex-wrap nx:items-start nx:justify-between nx:gap-4">
          <div className="nx:space-y-2">
            <PageHeading>Glaze · Book a table</PageHeading>
            <p className="nx:text-muted-foreground">
              Same composition. Reference palette versus nxds tokens.
            </p>
          </div>
          <Button variant="outline" disabled={!experiment} onClick={reset}>
            Reset to Glaze
          </Button>
        </header>
        <p className="nx:typography-body-small nx:text-muted-foreground">
          Font difference: Glaze’s exact face requires a separate license. Both
          local previews use bundled Geist. Card structure and spacing follow
          the reference; glyphs and text wrapping can differ.
        </p>
        <section
          aria-labelledby="glaze-reference-title"
          className="nx:overflow-hidden nx:rounded-lg nx:border-default nx:border-border-default"
        >
          <div className="nx:space-y-1 nx:border-b-default nx:border-border-default nx:px-4 nx:py-3">
            <h2
              id="glaze-reference-title"
              className="nx:m-0 nx:typography-label-default"
            >
              Glaze reference palette · Geist
            </h2>
            <p className="nx:typography-body-small nx:text-muted-foreground">
              Local reproduction. Booking actions use a local fixture.
            </p>
          </div>
          {experiment && (
            <GlazeFrame experiment={experiment} reference onChange={change} />
          )}
        </section>
        <section
          aria-labelledby="glaze-nxds-title"
          className="nx:overflow-hidden nx:rounded-lg nx:border-default nx:border-border-default"
        >
          <div className="nx:space-y-1 nx:border-b-default nx:border-border-default nx:px-4 nx:py-3">
            <h2
              id="glaze-nxds-title"
              className="nx:m-0 nx:typography-label-default"
            >
              Glaze layout · nxds tokens
            </h2>
            <p className="nx:typography-body-small nx:text-muted-foreground">
              Same data, font and geometry. Native token colors; local frame and
              glass recipes.
            </p>
          </div>
          {experiment && (
            <GlazeFrame
              experiment={experiment}
              reference={false}
              onChange={change}
            />
          )}
        </section>
        <section aria-label="Glaze findings" className="nx:space-y-3">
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
            Repeated candidates: typography recipes, compact sizing, decoration
            opt-outs and nested card recipes. Keep conversation layout and glass
            effects local. Backdrop blur is omitted to follow the repository
            browser-support policy. Core nxds is unchanged.
          </p>
        </section>
        <footer className="nx:flex nx:flex-wrap nx:justify-between nx:gap-3 nx:typography-body-small nx:text-muted-foreground">
          <p role="status">
            {saved
              ? 'Glaze changes are remembered separately in this browser.'
              : 'Changes work here, but could not be saved in this browser.'}
          </p>
          <a
            href="https://design.how/systems/glaze#book-a-table"
            target="_blank"
            rel="noreferrer"
            className="nx:text-primary-subtle-foreground nx:underline"
          >
            Glaze reference ↗
          </a>
        </footer>
      </div>
    </WorkspaceLayout>
  );
}
