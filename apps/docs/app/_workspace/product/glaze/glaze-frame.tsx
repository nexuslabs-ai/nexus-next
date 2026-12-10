'use client';

import { useEffect, useRef, useState } from 'react';

import { GLAZE_CHANNEL, type GlazeExperiment, readGlaze } from './model';

export function GlazeFrame({
  experiment,
  reference,
  onChange,
}: {
  experiment: GlazeExperiment;
  reference: boolean;
  onChange: (next: GlazeExperiment) => void;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(420);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    function sendState() {
      frame.current?.contentWindow?.postMessage(
        { channel: GLAZE_CHANNEL, type: 'state', experiment, reference },
        location.origin
      );
    }
    function receive(event: MessageEvent) {
      if (
        event.origin !== location.origin ||
        event.source !== frame.current?.contentWindow ||
        event.data?.channel !== GLAZE_CHANNEL
      )
        return;
      if (event.data.type === 'ready') sendState();
      if (event.data.type === 'rendered') setReady(true);
      if (
        event.data.type === 'size' &&
        typeof event.data.height === 'number' &&
        Number.isFinite(event.data.height)
      )
        setHeight(Math.max(420, Math.min(3000, event.data.height)));
      if (event.data.type === 'change') {
        const valid = readGlaze(event.data.experiment);
        if (valid) onChange(valid);
      }
    }
    window.addEventListener('message', receive);
    sendState();
    return () => window.removeEventListener('message', receive);
  }, [experiment, reference, onChange]);
  function connect() {
    frame.current?.contentWindow?.postMessage(
      { channel: GLAZE_CHANNEL, type: 'connect' },
      location.origin
    );
  }
  return (
    <div className="nx:relative">
      {!ready && (
        <p
          role="status"
          className="nx:absolute nx:inset-x-0 nx:top-6 nx:text-center"
        >
          Preparing Glaze…
        </p>
      )}
      <iframe
        ref={frame}
        src="/preview/glaze"
        title={reference ? 'Glaze reference palette' : 'Glaze with nxds tokens'}
        onLoad={connect}
        className="nx:block nx:w-full nx:border-0"
        style={{ height, visibility: ready ? 'visible' : 'hidden' }}
      />
    </div>
  );
}
