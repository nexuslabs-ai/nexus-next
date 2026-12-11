'use client';

import { type ReactNode, useId, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';

import type { LookMode, NxdsAppearancePrefs } from '@nxds/core/preferences';

import { lookPreferences } from '../preferences/look-preferences';

import { activeLook } from './active-look';
import { LookPortalContext } from './portal-context';

const subscribe = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export interface LookScopeProps {
  mode: LookMode;
  preferences?: Partial<NxdsAppearancePrefs>;
  children: ReactNode;
  className?: string;
}

export function LookScope({
  mode,
  preferences = {},
  children,
  className = '',
}: LookScopeProps) {
  const id = useId();
  const mounted = useSyncExternalStore(
    subscribe,
    clientSnapshot,
    serverSnapshot
  );
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const attributes = {
    ...lookPreferences(preferences),
    'data-look': activeLook.id,
    'data-look-owner': id,
    className: `${activeLook.scopeClassName} ${mode === 'dark' ? 'dark nx:[color-scheme:dark]' : 'nx:[color-scheme:light]'}`,
  };

  return (
    <LookPortalContext value={container}>
      <div
        {...attributes}
        className={`${attributes.className} nx:[background:var(--nx-color-background)] ${className}`}
      >
        {children}
      </div>
      {mounted &&
        createPortal(
          <div {...attributes} data-look-portal="" ref={setContainer} />,
          document.body
        )}
    </LookPortalContext>
  );
}
