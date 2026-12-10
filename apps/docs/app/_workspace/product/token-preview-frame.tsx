'use client';

import { useEffect, useRef, useState } from 'react';

import { PREVIEW_CHANNEL, type ProductExperiment } from './experiment';

export function TokenPreviewFrame({
  experiment,
}: {
  experiment: ProductExperiment;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(640);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    function sendState() {
      frame.current?.contentWindow?.postMessage(
        { channel: PREVIEW_CHANNEL, type: 'state', experiment },
        location.origin
      );
    }
    function receive(event: MessageEvent) {
      if (
        event.origin !== location.origin ||
        event.source !== frame.current?.contentWindow ||
        event.data?.channel !== PREVIEW_CHANNEL
      )
        return;
      if (event.data.type === 'ready') sendState();
      if (event.data.type === 'rendered') setReady(true);
      if (
        event.data.type === 'size' &&
        typeof event.data.height === 'number' &&
        Number.isFinite(event.data.height)
      ) {
        setHeight(Math.max(640, Math.min(5000, event.data.height)));
      }
    }
    window.addEventListener('message', receive);
    sendState();
    return () => window.removeEventListener('message', receive);
  }, [experiment]);

  function connect() {
    frame.current?.contentWindow?.postMessage(
      { channel: PREVIEW_CHANNEL, type: 'connect' },
      location.origin
    );
  }

  return (
    <div className="nx:relative">
      {!ready && (
        <p
          role="status"
          className="nx:absolute nx:inset-x-0 nx:top-8 nx:text-center"
        >
          Preparing token preview…
        </p>
      )}
      <iframe
        ref={frame}
        title="Sodium layout with nxds tokens"
        src="/preview/backfill-tokens"
        onLoad={connect}
        className="nx:block nx:w-full nx:border-0"
        style={{ height, visibility: ready ? 'visible' : 'hidden' }}
      />
    </div>
  );
}
