'use client';
import { useEffect, useRef, useState } from 'react';

import {
  PREVIEW_CHANNEL,
  readExperiment,
  sodiumExperiment,
} from './experiment';

export function useBackfillPreview() {
  const [experiment, setExperiment] = useState(sodiumExperiment);
  const content = useRef<HTMLDivElement>(null);
  const synchronized = useRef(false);

  useEffect(() => {
    function ready() {
      if (window.parent !== window)
        window.parent.postMessage(
          { channel: PREVIEW_CHANNEL, type: 'ready' },
          location.origin
        );
    }
    function receive(event: MessageEvent) {
      if (
        event.origin !== location.origin ||
        event.source !== window.parent ||
        event.data?.channel !== PREVIEW_CHANNEL
      )
        return;
      if (event.data.type === 'connect') ready();
      if (event.data.type !== 'state') return;
      const next = readExperiment(event.data.experiment);
      if (next) {
        synchronized.current = true;
        setExperiment(next);
      }
    }
    window.addEventListener('message', receive);
    ready();
    return () => window.removeEventListener('message', receive);
  }, []);

  useEffect(() => {
    if (!synchronized.current) return;
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled)
        window.parent.postMessage(
          { channel: PREVIEW_CHANNEL, type: 'rendered' },
          location.origin
        );
    });
    return () => {
      cancelled = true;
    };
  }, [experiment]);

  useEffect(() => {
    if (!content.current) return;
    const element = content.current;
    const observer = new ResizeObserver(() =>
      window.parent.postMessage(
        {
          channel: PREVIEW_CHANNEL,
          type: 'size',
          height: Math.ceil(element.getBoundingClientRect().height) + 96,
        },
        location.origin
      )
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return { experiment, content };
}
