import type { Metadata } from 'next';

import { LimePreview } from '../../_workspace/product/lime/lime-preview';

import './fonts.css';

export const metadata: Metadata = {
  title: 'Lime preview',
  robots: { index: false, follow: false },
};
export default function LimePreviewPage() {
  return <LimePreview />;
}
