import type { ReactNode } from 'react';

import { NxdsAppearanceProvider } from '@nxds/react/appearance';
import { NxdsAppearanceScript } from '@nxds/react/appearance/server';

import {
  DOCS_APPEARANCE_DEFAULT_STATE,
  DOCS_APPEARANCE_STORAGE_KEY,
} from '../_lib/appearance-controls';
import {
  FRAMEWORK_BOOTSTRAP_SCRIPT,
  FRAMEWORK_PANEL_CSS,
} from '../_lib/frameworks';

export function DocsAppearance({ children }: { children: ReactNode }) {
  return (
    <>
      <NxdsAppearanceScript
        storageKey={DOCS_APPEARANCE_STORAGE_KEY}
        defaultState={DOCS_APPEARANCE_DEFAULT_STATE}
      />
      <script
        data-docs-framework-script=""
        dangerouslySetInnerHTML={{ __html: FRAMEWORK_BOOTSTRAP_SCRIPT }}
      />
      <style
        data-docs-framework-style=""
        dangerouslySetInnerHTML={{ __html: FRAMEWORK_PANEL_CSS }}
      />
      <NxdsAppearanceProvider
        storageKey={DOCS_APPEARANCE_STORAGE_KEY}
        defaultState={DOCS_APPEARANCE_DEFAULT_STATE}
      >
        {children}
      </NxdsAppearanceProvider>
    </>
  );
}
