import type { Metadata } from 'next';

import { SodiumTokenPreview } from '../../_workspace/product/sodium-token-preview';

import '../backfill/fonts.css';

export const metadata: Metadata = {
  title: 'Sodium layout with nxds tokens',
  robots: { index: false, follow: false },
};

export default function SodiumTokenPreviewPage() {
  return <SodiumTokenPreview />;
}
