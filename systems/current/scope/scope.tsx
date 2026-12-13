'use client';

import {
  type ReactNode,
  useEffect,
  useState,
  useSyncExternalStore,
} from 'react';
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
  // A mode switch recolors everything at once. Transitions stay off until the
  // frame after the switch has painted, so no control tweens through it.
  const [shownMode, setShownMode] = useState(mode);
  const [switching, setSwitching] = useState(false);
  if (mode !== shownMode) {
    setShownMode(mode);
    setSwitching(true);
  }
  useEffect(() => {
    if (!switching) return;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setSwitching(false));
    });
    return () => cancelAnimationFrame(frame);
  }, [switching]);

  const { style, ...flags } = scopePreferences(preferences);
  const preferenceAttributes = {
    ...flags,
    style: switching
      ? { ...style, '--nx-preference-transition-duration': '0ms' }
      : style,
  };
  // Only DM Sans 400 and 600 upright ship, so no other face is faked. iOS
  // enlarges text when a phone turns to landscape, so the scope keeps the
  // size the text-size preference sets.
  const scopeClassName = `nx:[color:var(--nx-color-foreground)] nx:[font:var(--nx-typography-font-body)] nx:[font-synthesis:none] nx:[-webkit-text-size-adjust:100%] ${modeClasses[mode]}`;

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
