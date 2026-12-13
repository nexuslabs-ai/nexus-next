'use client';

import { type ReactNode, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';

import { PortalContext } from './portal-context.ts';
import { type Preferences, scopePreferences } from './preferences.ts';

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

const modeClasses = {
  light: 'nx:[color-scheme:light]',
  dark: 'dark nx:[color-scheme:dark]',
} as const;

export type SystemScopeProps = {
  mode: 'light' | 'dark';
  preferences?: Partial<Preferences>;
  className?: string;
  children: ReactNode;
};

/**
 * Sets the mode and preferences for everything inside it. Overlays portal into
 * a matching element on `document.body`, so they keep both.
 */
export function SystemScope({
  mode,
  preferences = {},
  className = '',
  children,
}: SystemScopeProps) {
  const mounted = useSyncExternalStore(
    subscribe,
    clientSnapshot,
    serverSnapshot
  );
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const preferenceAttributes = scopePreferences(preferences);
  const scopeClassName = `nx:[color:var(--nx-color-foreground)] nx:[font:var(--nx-typography-font-body)] nx:[font-synthesis:none] ${modeClasses[mode]}`;

  return (
    <PortalContext value={container}>
      <div
        {...preferenceAttributes}
        data-nx-scope=""
        className={`${scopeClassName} nx:[background:var(--nx-color-background)] ${className}`}
      >
        {children}
      </div>
      {mounted &&
        createPortal(
          <div
            {...preferenceAttributes}
            data-nx-scope=""
            data-nx-portal=""
            className={scopeClassName}
            ref={setContainer}
          />,
          document.body
        )}
    </PortalContext>
  );
}
