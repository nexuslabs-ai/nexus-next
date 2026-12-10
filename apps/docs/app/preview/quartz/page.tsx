import type { Metadata } from 'next';

import { QuartzPreview } from '../../_workspace/product/quartz/quartz-preview';
export const metadata: Metadata = {
  title: 'Quartz preview',
  robots: { index: false, follow: false },
};
export default function QuartzPreviewPage() {
  return <QuartzPreview />;
}
