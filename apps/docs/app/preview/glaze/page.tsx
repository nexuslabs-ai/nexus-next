import type { Metadata } from 'next';

import { GlazePreview } from '../../_workspace/product/glaze/glaze-preview';
export const metadata: Metadata = {
  title: 'Glaze preview',
  robots: { index: false, follow: false },
};
export default function GlazePreviewPage() {
  return <GlazePreview />;
}
