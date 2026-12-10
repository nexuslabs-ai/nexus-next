'use client';

import { type ReactNode, useId, useState } from 'react';

import { Input, Label, NativeSelect, NativeSelectOption } from '@nxds/react';

export function ProductGroup({
  title,
  children,
  open = false,
}: {
  title: string;
  children: ReactNode;
  open?: boolean;
}) {
  return (
    <details
      open={open}
      className="nx:border-b-default nx:border-border-default nx:pb-4"
    >
      <summary className="nx:cursor-pointer nx:py-2 nx:typography-label-default">
        {title}
      </summary>
      <div className="nx:space-y-4 nx:pt-3">{children}</div>
    </details>
  );
}

export function ProductTextField({
  label,
  value,
  onChange,
  color = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  color?: boolean;
}) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  function changeText(next: string) {
    if (color) setDraft(next);
    onChange(next);
  }
  return (
    <div className="nx:space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <div className="nx:flex nx:items-center nx:gap-2">
        {color && (
          <Input
            type="color"
            aria-label={`Choose ${label.toLowerCase()}`}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            className="nx:w-10 nx:shrink-0 nx:p-1"
          />
        )}
        <Input
          id={id}
          value={draft ?? value}
          maxLength={200}
          onChange={(event) => changeText(event.target.value)}
          onBlur={() => setDraft(null)}
        />
      </div>
    </div>
  );
}

export function ProductNumberField({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (value: number) => void;
}) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);
  function change(raw: string) {
    setDraft(raw);
    const number = Number(raw);
    if (raw === '' || !Number.isFinite(number) || number < min || number > max)
      return;
    onChange(number);
  }
  return (
    <div className="nx:space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type="number"
        value={draft ?? value}
        min={min}
        max={max}
        step={step}
        onChange={(event) => change(event.target.value)}
        onBlur={() => setDraft(null)}
      />
    </div>
  );
}

export function ProductSelect<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly { label: string; value: T }[];
  onChange: (value: T) => void;
}) {
  const id = useId();
  return (
    <div className="nx:space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <NativeSelect
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value as T)}
      >
        {options.map((option) => (
          <NativeSelectOption key={option.value} value={option.value}>
            {option.label}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </div>
  );
}
