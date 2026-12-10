import { DocsAppearance } from '../_components/DocsAppearance';
import { TopNav } from '../_components/TopNav';

export default function WorkspaceGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DocsAppearance>
      <TopNav />
      <main>{children}</main>
    </DocsAppearance>
  );
}
