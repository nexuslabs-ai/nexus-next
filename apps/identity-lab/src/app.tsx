import { useState } from 'react';

import { LimeProof } from './lime-proof';
import { PipelineProof } from './pipeline-proof';

export function App() {
  const [largeText, setLargeText] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [pointerCursors, setPointerCursors] = useState(false);
  const [fontSmoothing, setFontSmoothing] = useState(false);
  const preferences = {
    uiFontSize: largeText ? 28 : 14,
    codeFontSize: largeText ? 24 : 12,
    reduceMotion,
    pointerCursors,
    fontSmoothing,
  };
  return (
    <>
      <header className="nx:mx-auto nx:[max-width:1100px] nx:[padding:40px_24px]">
        <p>Nexus Next / Lime reference proof</p>
        <h1 className="nx:[font-size:clamp(28px,4vw,44px)] nx:[font-weight:400] nx:[letter-spacing:-0.035em]">
          Lime on the same components.
        </h1>
        <p>
          Button, Input, InputGroup, Card and Dialog share authored Lime
          recipes. The settings flow combines them with local validation and
          saving.
        </p>
        <div className="nx:flex nx:flex-wrap nx:[gap:16px]">
          <div>
            <input
              type="checkbox"
              id="pref-largeText"
              checked={largeText}
              onChange={(event) => setLargeText(event.target.checked)}
            />{' '}
            <label htmlFor="pref-largeText">Larger text</label>
          </div>
          <div>
            <input
              type="checkbox"
              id="pref-reduceMotion"
              checked={reduceMotion}
              onChange={(event) => setReduceMotion(event.target.checked)}
            />{' '}
            <label htmlFor="pref-reduceMotion">Reduced motion</label>
          </div>
          <div>
            <input
              type="checkbox"
              id="pref-pointerCursors"
              checked={pointerCursors}
              onChange={(event) => setPointerCursors(event.target.checked)}
            />{' '}
            <label htmlFor="pref-pointerCursors">Pointer cursors</label>
          </div>
          <div>
            <input
              type="checkbox"
              id="pref-fontSmoothing"
              checked={fontSmoothing}
              onChange={(event) => setFontSmoothing(event.target.checked)}
            />{' '}
            <label htmlFor="pref-fontSmoothing">Font smoothing</label>
          </div>
        </div>
      </header>
      <PipelineProof preferences={preferences} />
      <LimeProof preferences={preferences} />
    </>
  );
}
