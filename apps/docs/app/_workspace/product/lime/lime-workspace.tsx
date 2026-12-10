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

import { LimeFrame } from './lime-frame';
import {
  defaultLime,
  LIME_STORAGE_KEY,
  type LimeExperiment,
  readLime,
} from './model';

export function LimeWorkspace() {
  const [experiment, setExperiment] = useState<LimeExperiment | null>(null);
  const [saved, setSaved] = useState(true);
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LIME_STORAGE_KEY);
      setExperiment(
        stored ? (readLime(JSON.parse(stored)) ?? defaultLime()) : defaultLime()
      );
    } catch {
      setExperiment(defaultLime());
      setSaved(false);
    }
  }, []);
  function change(next: LimeExperiment) {
    const valid = readLime(next);
    if (!valid) return;
    setExperiment(valid);
    try {
      localStorage.setItem(LIME_STORAGE_KEY, JSON.stringify(valid));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }
  function reset() {
    change({
      ...defaultLime(),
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
          Lime glow
          <Switch
            checked={experiment.glow}
            onCheckedChange={(glow) => change({ ...experiment, glow })}
          />
        </Label>
        <p className="nx:typography-body-small nx:text-muted-foreground">
          Turn off the glow to see the native nxds primary fill. Both previews
          keep the same layout.
        </p>
      </ProductGroup>
      <ProductGroup title="Example data" open>
        <ProductTextField
          label="Name"
          value={experiment.name}
          onChange={(name) => change({ ...experiment, name })}
        />
        <ProductTextField
          label="Initials"
          value={experiment.initials}
          onChange={(initials) => change({ ...experiment, initials })}
        />
        <ProductNumberField
          label="Available balance"
          value={experiment.balance}
          min={0}
          max={1000000}
          step={0.01}
          onChange={(balance) => change({ ...experiment, balance })}
        />
        <ProductTextField
          label="Fund name"
          value={experiment.fund}
          onChange={(fund) => change({ ...experiment, fund })}
        />
        <ProductNumberField
          label="Saved"
          value={experiment.saved}
          min={0}
          max={experiment.target}
          onChange={(amount) => change({ ...experiment, saved: amount })}
        />
        <ProductNumberField
          label="Target"
          value={experiment.target}
          min={1}
          max={1000000}
          onChange={(target) => change({ ...experiment, target })}
        />
      </ProductGroup>
      <ProductGroup title="Behavior checks">
        <Label className="nx:flex nx:items-center nx:justify-between nx:gap-3">
          Simulate error
          <Switch
            checked={experiment.simulateError}
            onCheckedChange={(simulateError) =>
              change({ ...experiment, simulateError })
            }
          />
        </Label>
        <Label className="nx:flex nx:items-center nx:justify-between nx:gap-3">
          Hold processing
          <Switch
            checked={experiment.processing}
            onCheckedChange={(processing) =>
              change({ ...experiment, processing })
            }
          />
        </Label>
        <p className="nx:typography-body-small nx:text-muted-foreground">
          Actions open an nxds dialog. Amounts, errors and processing are local
          fixtures.
        </p>
      </ProductGroup>
    </div>
  ) : (
    <p>Loading Lime…</p>
  );

  return (
    <WorkspaceLayout
      panelTitle="Customize Lime"
      panelDescription="Change both examples together."
      aside={panel}
      sheetTrigger={<Button variant="outline">Customize Lime</Button>}
    >
      <PlaygroundViewNav />
      <ProductExampleNav current="lime" />
      <div className="nx:space-y-6">
        <header className="nx:flex nx:flex-wrap nx:items-start nx:justify-between nx:gap-4">
          <div className="nx:space-y-2">
            <PageHeading>Lime · Home</PageHeading>
            <p className="nx:text-muted-foreground">
              Same composition. Reference colors versus nxds tokens.
            </p>
          </div>
          <Button variant="outline" disabled={!experiment} onClick={reset}>
            Reset to Lime
          </Button>
        </header>
        <section
          aria-labelledby="lime-reference-title"
          className="nx:overflow-hidden nx:rounded-lg nx:border-default nx:border-border-default"
        >
          <div className="nx:space-y-1 nx:border-b-default nx:border-border-default nx:px-4 nx:py-3">
            <h2
              id="lime-reference-title"
              className="nx:m-0 nx:typography-label-default"
            >
              Lime reference palette
            </h2>
            <p className="nx:typography-body-small nx:text-muted-foreground">
              Local reproduction of the Home example. Action dialogs are our
              demo extension.
            </p>
          </div>
          {experiment && (
            <LimeFrame experiment={experiment} reference onChange={change} />
          )}
        </section>
        <section
          aria-labelledby="lime-nxds-title"
          className="nx:overflow-hidden nx:rounded-lg nx:border-default nx:border-border-default"
        >
          <div className="nx:space-y-1 nx:border-b-default nx:border-border-default nx:px-4 nx:py-3">
            <h2
              id="lime-nxds-title"
              className="nx:m-0 nx:typography-label-default"
            >
              Lime layout · nxds tokens
            </h2>
            <p className="nx:typography-body-small nx:text-muted-foreground">
              Shared layout, font and data. The native palette is intentionally
              different; the glow remains local.
            </p>
          </div>
          {experiment && (
            <LimeFrame
              experiment={experiment}
              reference={false}
              onChange={change}
            />
          )}
        </section>
        <section aria-label="Lime findings" className="nx:space-y-3">
          <h2 className="nx:typography-heading-xsmall">
            What still needs local styling?
          </h2>
          <div className="nx:overflow-x-auto">
            <table className="nx:w-full nx:typography-body-small">
              <thead>
                <tr className="nx:text-left">
                  <th className="nx:p-3">Part</th>
                  <th className="nx:p-3">What we use</th>
                  <th className="nx:p-3">What stays local / why</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="nx:p-3">Layout and sizing</td>
                  <td className="nx:p-3">
                    nxds spacing, 48px Button, 32px Avatar
                  </td>
                  <td className="nx:p-3">
                    The composition is local. No new sizing tokens needed.
                  </td>
                </tr>
                <tr>
                  <td className="nx:p-3">Typography</td>
                  <td className="nx:p-3">
                    nxds size, weight and family tokens
                  </td>
                  <td className="nx:p-3">
                    42px balance line height, −.01em tracking, 1.5 fund-label
                    line height. Hanken Grotesk is a supplied font.
                  </td>
                </tr>
                <tr>
                  <td className="nx:p-3">Glow</td>
                  <td className="nx:p-3">nxds Button behavior</td>
                  <td className="nx:p-3">
                    Reference gradients, light colors and inset shadows. This
                    material is not a shared elevation preset.
                  </td>
                </tr>
                <tr>
                  <td className="nx:p-3">Action and avatar shape</td>
                  <td className="nx:p-3">
                    Existing round shape and size utilities
                  </td>
                  <td className="nx:p-3">
                    Remove Button border and Avatar hairline; keep 20px supplied
                    icons and 0.95 press scale. Reference glow hover animation
                    is not reproduced.
                  </td>
                </tr>
                <tr>
                  <td className="nx:p-3">Savings meter</td>
                  <td className="nx:p-3">
                    nxds spacing, radius and color tokens
                  </td>
                  <td className="nx:p-3">
                    Small semantic meter. Shared Progress describes task
                    progress; savings is a bounded amount.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="nx:typography-body-small nx:text-muted-foreground">
            Core nxds is unchanged. Local recipes do not prove a missing global
            token. Both modes follow Lime’s published theme; nxds colors are
            generated from its lime seed.
          </p>
        </section>
        <footer className="nx:flex nx:flex-wrap nx:justify-between nx:gap-3 nx:typography-body-small nx:text-muted-foreground">
          <p role="status">
            {saved
              ? 'Lime changes are remembered separately in this browser.'
              : 'Changes work here, but could not be saved in this browser.'}
          </p>
          <a
            href="https://design.how/systems/lime#home"
            target="_blank"
            rel="noreferrer"
            className="nx:text-primary-subtle-foreground nx:underline"
          >
            Lime reference ↗
          </a>
        </footer>
      </div>
    </WorkspaceLayout>
  );
}
