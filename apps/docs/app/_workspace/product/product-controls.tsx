'use client';

import { useId } from 'react';

import {
  CORNER_OPTIONS,
  DENSITY_OPTIONS,
  ELEVATION_OPTIONS,
  FONT_OPTIONS,
  type NxdsAppearanceState,
  STROKE_OPTIONS,
} from '@nxds/core';
import { Label, Switch } from '@nxds/react';

import {
  BACKFILL_STATUS_LABELS,
  BACKFILL_STATUSES,
  type BackfillData,
  type BackfillPalette,
  SODIUM_MONO,
  SODIUM_SANS,
} from '@/blocks/jobs/backfill/backfill-model';

import type { ProductExperiment } from './experiment';
import {
  ProductGroup,
  ProductNumberField,
  ProductSelect,
  ProductTextField,
} from './product-fields';

const PALETTE_LABELS: Record<keyof BackfillPalette, string> = {
  page: 'Background',
  panel: 'Header surface',
  text: 'Text and progress',
  muted: 'Secondary text',
  border: 'Borders',
  connector: 'Step connectors',
  accent: 'Accent',
  accentText: 'Accent text and focus',
  accentEdge: 'Active step border',
  selected: 'Active step background',
  button: 'Button background',
  buttonText: 'Button text',
  buttonBorder: 'Button border',
  success: 'Success',
  warning: 'Warning',
  failure: 'Failure',
};
const FONTS = [
  { label: 'Commit Mono', value: SODIUM_MONO },
  { label: 'Inter Display', value: SODIUM_SANS },
  ...FONT_OPTIONS.map((font) => ({ label: font.label, value: font.family })),
];
const STATUSES = BACKFILL_STATUSES.map((value) => ({
  value,
  label: BACKFILL_STATUS_LABELS[value],
}));

export function ProductControls({
  experiment,
  onChange,
}: {
  experiment: ProductExperiment;
  onChange: (next: ProductExperiment) => void;
}) {
  const motionId = useId();
  const { appearance, data } = experiment;
  const palette = experiment.palettes[appearance.mode];
  function appearanceChange(patch: Partial<NxdsAppearanceState>) {
    onChange({
      ...experiment,
      appearance: { ...appearance, ...patch, mode: appearance.mode },
    });
  }
  function prefsChange(patch: Partial<NxdsAppearanceState['prefs']>) {
    appearanceChange({ prefs: { ...appearance.prefs, ...patch } });
  }
  function dataChange(patch: Partial<BackfillData>) {
    const next = { ...data, ...patch };
    next.completed = Math.min(next.completed, next.total);
    onChange({ ...experiment, data: next });
  }
  function paletteChange(key: keyof BackfillPalette, value: string) {
    if (!/^#[0-9a-f]{6}$/i.test(value)) return;
    const next = { ...palette, [key]: value };
    if (key === 'accent') {
      next.buttonBorder = value;
      next.accentEdge = value;
      if (appearance.mode === 'light') next.button = value;
      if (appearance.mode === 'dark') {
        next.buttonText = value;
        next.accentText = value;
      }
    }
    onChange({
      ...experiment,
      palettes: { ...experiment.palettes, [appearance.mode]: next },
    });
  }

  return (
    <div className="nx:space-y-4">
      <ProductGroup title="Appearance" open>
        <ProductSelect
          label="Mode"
          value={appearance.mode}
          options={[
            { value: 'light', label: 'Light' },
            { value: 'dark', label: 'Dark' },
          ]}
          onChange={(mode) =>
            onChange({ ...experiment, appearance: { ...appearance, mode } })
          }
        />
        <ProductTextField
          label="Accent"
          value={palette.accent}
          color
          onChange={(value) => paletteChange('accent', value)}
        />
        <ProductNumberField
          label="Panel width"
          value={experiment.width}
          min={280}
          max={900}
          onChange={(width) => onChange({ ...experiment, width })}
        />
      </ProductGroup>
      <ProductGroup title="Colors">
        <p className="nx:typography-body-small nx:text-muted-foreground">
          Editing {appearance.mode} mode.
        </p>
        {(Object.keys(PALETTE_LABELS) as (keyof BackfillPalette)[])
          .filter((key) => key !== 'accent')
          .map((key) => (
            <ProductTextField
              key={key}
              label={PALETTE_LABELS[key]}
              value={palette[key]}
              color
              onChange={(value) => paletteChange(key, value)}
            />
          ))}
      </ProductGroup>
      <ProductGroup title="Type and shape">
        <ProductSelect
          label="UI font"
          value={appearance.prefs.uiFont}
          options={FONTS}
          onChange={(uiFont) => prefsChange({ uiFont })}
        />
        <ProductSelect
          label="Heading font"
          value={appearance.prefs.headingFont ?? ''}
          options={[{ label: 'Same as UI', value: '' }, ...FONTS]}
          onChange={(headingFont) =>
            prefsChange({ headingFont: headingFont || null })
          }
        />
        <ProductSelect
          label="Code font"
          value={appearance.prefs.codeFont}
          options={FONTS}
          onChange={(codeFont) => prefsChange({ codeFont })}
        />
        <ProductNumberField
          label="UI font size"
          value={appearance.prefs.uiFontSize}
          min={8}
          max={32}
          onChange={(uiFontSize) => prefsChange({ uiFontSize })}
        />
        <ProductNumberField
          label="Code font size"
          value={appearance.prefs.codeFontSize}
          min={8}
          max={32}
          onChange={(codeFontSize) => prefsChange({ codeFontSize })}
        />
        <ProductSelect
          label="Density"
          value={appearance.density}
          options={DENSITY_OPTIONS}
          onChange={(density) => appearanceChange({ density })}
        />
        <ProductSelect
          label="Corners"
          value={appearance.corners}
          options={CORNER_OPTIONS}
          onChange={(corners) => appearanceChange({ corners })}
        />
        <ProductSelect
          label="Elevation"
          value={appearance.elevation}
          options={ELEVATION_OPTIONS}
          onChange={(elevation) => appearanceChange({ elevation })}
        />
        <ProductSelect
          label="Stroke"
          value={appearance.stroke}
          options={STROKE_OPTIONS}
          onChange={(stroke) => appearanceChange({ stroke })}
        />
        <ProductNumberField
          label="Spacing multiplier"
          value={experiment.spacing}
          min={0.75}
          max={2}
          step={0.05}
          onChange={(spacing) => onChange({ ...experiment, spacing })}
        />
      </ProductGroup>
      <ProductGroup title="Motion">
        <div className="nx:flex nx:items-center nx:justify-between nx:gap-3">
          <Label htmlFor={motionId}>Reduce motion</Label>
          <Switch
            id={motionId}
            checked={appearance.prefs.reduceMotion}
            onCheckedChange={(reduceMotion) => prefsChange({ reduceMotion })}
          />
        </div>
        <ProductNumberField
          label="Animation cycle (ms)"
          value={experiment.motionDuration}
          min={200}
          max={2000}
          step={100}
          onChange={(motionDuration) =>
            onChange({ ...experiment, motionDuration })
          }
        />
      </ProductGroup>
      <ProductGroup title="Run and progress" open>
        <ProductTextField
          label="Title"
          value={data.title}
          onChange={(title) => dataChange({ title })}
        />
        <ProductTextField
          label="Run ID"
          value={data.runId}
          onChange={(runId) => dataChange({ runId })}
        />
        <ProductSelect
          label="Run status"
          value={data.status}
          options={STATUSES}
          onChange={(status) => dataChange({ status })}
        />
        <ProductTextField
          label="Elapsed"
          value={data.elapsed}
          onChange={(elapsed) => dataChange({ elapsed })}
        />
        <ProductNumberField
          label="Completed partitions"
          value={data.completed}
          min={0}
          max={data.total}
          onChange={(completed) => dataChange({ completed })}
        />
        <ProductNumberField
          label="Total partitions"
          value={data.total}
          min={1}
          max={100000000}
          onChange={(total) => dataChange({ total })}
        />
        {(['rows', 'workers', 'failed', 'remaining'] as const).map((key) => (
          <ProductTextField
            key={key}
            label={key.charAt(0).toUpperCase() + key.slice(1)}
            value={data[key]}
            onChange={(value) => dataChange({ [key]: value })}
          />
        ))}
      </ProductGroup>
      {data.steps.map((step, index) => (
        <ProductGroup key={index} title={`Step ${index + 1}: ${step.label}`}>
          {(['label', 'detail', 'duration', 'tab'] as const).map((key) => (
            <ProductTextField
              key={key}
              label={key.charAt(0).toUpperCase() + key.slice(1)}
              value={step[key]}
              onChange={(value) =>
                dataChange({
                  steps: data.steps.map((item, position) =>
                    position === index ? { ...item, [key]: value } : item
                  ),
                })
              }
            />
          ))}
          <ProductSelect
            label="Step status"
            value={step.status}
            options={STATUSES}
            onChange={(status) =>
              dataChange({
                steps: data.steps.map((item, position) =>
                  position === index ? { ...item, status } : item
                ),
              })
            }
          />
        </ProductGroup>
      ))}
    </div>
  );
}
