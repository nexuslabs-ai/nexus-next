'use client';

import { useEffect, useRef, useState } from 'react';

import { DEFAULT_NXDS_APPEARANCE } from '@nxds/core';
import { NxdsAppearanceProvider } from '@nxds/react/appearance';

import {
  defaultQuartz,
  QUARTZ_CHANNEL,
  QUARTZ_FONT,
  type QuartzExperiment,
  readQuartz,
} from './model';
import {
  NXDS_QUARTZ_PALETTE,
  QUARTZ_PALETTES,
  QuartzRelease,
} from './quartz-release';

export function QuartzPreview() {
  const [experiment, setExperiment] = useState(defaultQuartz);
  const [reference, setReference] = useState(false);
  const content = useRef<HTMLElement>(null);
  const synchronized = useRef(false);

  useEffect(() => {
    function sendReady() {
      window.parent.postMessage(
        { channel: QUARTZ_CHANNEL, type: 'ready' },
        location.origin
      );
    }
    function receive(event: MessageEvent) {
      if (
        event.origin !== location.origin ||
        event.source !== window.parent ||
        event.data?.channel !== QUARTZ_CHANNEL
      )
        return;
      if (event.data.type === 'connect') sendReady();
      if (event.data.type !== 'state') return;
      const next = readQuartz(event.data.experiment);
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
          { channel: QUARTZ_CHANNEL, type: 'rendered' },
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
          channel: QUARTZ_CHANNEL,
          type: 'size',
          height: Math.ceil(element.getBoundingClientRect().height),
        },
        location.origin
      )
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function change(next: QuartzExperiment) {
    const valid = readQuartz(next);
    if (!valid) return;
    setExperiment(valid);
    window.parent.postMessage(
      { channel: QUARTZ_CHANNEL, type: 'change', experiment: valid },
      location.origin
    );
  }

  const appearance = {
    ...DEFAULT_NXDS_APPEARANCE,
    mode: experiment.mode,
    brandColor: '#7766aa',
    prefs: {
      ...DEFAULT_NXDS_APPEARANCE.prefs,
      uiFont: QUARTZ_FONT,
      headingFont: QUARTZ_FONT,
      reduceMotion: true,
    },
  };
  const palette = reference
    ? QUARTZ_PALETTES[experiment.mode]
    : NXDS_QUARTZ_PALETTE;
  return (
    <NxdsAppearanceProvider state={appearance} storageKey={false}>
      <main
        ref={content}
        className="nx:flex nx:justify-center nx:px-4 nx:py-6"
        style={{ backgroundColor: palette.canvas, minHeight: 694 }}
      >
        <div className="nx:flex nx:w-full nx:justify-center nx:self-start">
          <QuartzRelease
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
