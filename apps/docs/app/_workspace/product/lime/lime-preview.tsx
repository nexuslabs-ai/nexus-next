'use client';

import { useEffect, useRef, useState } from 'react';

import { DEFAULT_NXDS_APPEARANCE } from '@nxds/core';
import { NxdsAppearanceProvider } from '@nxds/react/appearance';

import { LIME_PALETTES, LimeHome, NXDS_LIME_PALETTE } from './lime-home';
import {
  defaultLime,
  LIME_CHANNEL,
  LIME_FONT,
  type LimeExperiment,
  readLime,
} from './model';

export function LimePreview() {
  const [experiment, setExperiment] = useState(defaultLime);
  const [reference, setReference] = useState(false);
  const content = useRef<HTMLElement>(null);
  const synchronized = useRef(false);

  useEffect(() => {
    function sendReady() {
      window.parent.postMessage(
        { channel: LIME_CHANNEL, type: 'ready' },
        location.origin
      );
    }
    function receive(event: MessageEvent) {
      if (
        event.origin !== location.origin ||
        event.source !== window.parent ||
        event.data?.channel !== LIME_CHANNEL
      )
        return;
      if (event.data.type === 'connect') sendReady();
      if (event.data.type !== 'state') return;
      const next = readLime(event.data.experiment);
      if (!next || typeof event.data.reference !== 'boolean') return;
      synchronized.current = true;
      setReference(event.data.reference);
      setExperiment(next);
    }
    window.addEventListener('message', receive);
    sendReady();
    return () => window.removeEventListener('message', receive);
  }, []);

  useEffect(() => {
    if (!synchronized.current) return;
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled)
        window.parent.postMessage(
          { channel: LIME_CHANNEL, type: 'rendered' },
          location.origin
        );
    });
    return () => {
      cancelled = true;
    };
  }, [experiment, reference]);

  useEffect(() => {
    if (!content.current) return;
    const element = content.current;
    const observer = new ResizeObserver(() =>
      window.parent.postMessage(
        {
          channel: LIME_CHANNEL,
          type: 'size',
          height: Math.ceil(element.getBoundingClientRect().height),
        },
        location.origin
      )
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function change(next: LimeExperiment) {
    const valid = readLime(next);
    if (!valid) return;
    setExperiment(valid);
    window.parent.postMessage(
      { channel: LIME_CHANNEL, type: 'change', experiment: valid },
      location.origin
    );
  }

  const appearance = {
    ...DEFAULT_NXDS_APPEARANCE,
    mode: experiment.mode,
    brandColor: '#e4f222',
    prefs: {
      ...DEFAULT_NXDS_APPEARANCE.prefs,
      uiFont: LIME_FONT,
      headingFont: LIME_FONT,
      reduceMotion: true,
    },
  };
  const palette = reference
    ? LIME_PALETTES[experiment.mode]
    : NXDS_LIME_PALETTE;
  return (
    <NxdsAppearanceProvider state={appearance} storageKey={false}>
      <main
        ref={content}
        className="nx:flex nx:justify-center nx:px-4 nx:py-6"
        style={{ backgroundColor: palette.page, minHeight: 420 }}
      >
        <div className="nx:flex nx:w-full nx:justify-center nx:self-start">
          <LimeHome
            key={experiment.reset}
            experiment={experiment}
            palette={palette}
            onChange={change}
          />
        </div>
      </main>
    </NxdsAppearanceProvider>
  );
}
