import type { Metadata } from 'next';

import { BackfillPreview } from '../../_workspace/product/backfill-preview';

import './fonts.css';

export const metadata: Metadata = {
  title: 'Backfill preview',
  robots: { index: false, follow: false },
};

export default function BackfillPreviewPage() {
  return <BackfillPreview />;
}
