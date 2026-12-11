import { useState } from 'react';

import type { NxdsAppearancePrefs } from '@nxds/core/preferences';

import { LookScope } from '@/looks/look-scope';
import { PipelineSettings } from '@/patterns/pipeline-settings/pipeline-settings';

export function PipelineProof({
  preferences,
}: {
  preferences: Partial<NxdsAppearancePrefs>;
}) {
  const [fail, setFail] = useState(false);
  async function save() {
    const shouldFail = fail;
    setFail(false);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    if (shouldFail) throw new Error('Local failure fixture');
  }
  return (
    <section
      id="pipeline-settings"
      aria-label="Pipeline settings integration"
      className="nx:mx-auto nx:[max-width:1100px] nx:[padding:24px]"
    >
      <h2>Pipeline settings</h2>
      <p>
        Edit, validate and save a pipeline. This local example resets on reload.
      </p>
      <div className="nx:mb-4">
        <input
          id="pipeline-failure"
          type="checkbox"
          checked={fail}
          onChange={(event) => setFail(event.target.checked)}
        />{' '}
        <label htmlFor="pipeline-failure">Simulate a failed save</label>
        <p>Fails once; retrying Save keeps your edits and succeeds.</p>
      </div>
      <div className="nx:grid nx:grid-cols-1 nx:md:grid-cols-2 nx:gap-4">
        {(['light', 'dark'] as const).map((mode) => (
          <div key={mode} data-pipeline-mode={mode}>
            <LookScope
              mode={mode}
              preferences={preferences}
              className="nx:min-w-0"
            >
              <PipelineSettings onSave={save} />
            </LookScope>
          </div>
        ))}
      </div>
    </section>
  );
}
