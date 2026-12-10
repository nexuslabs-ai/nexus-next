import { DocsAppearance } from '../_components/DocsAppearance';
import { Footer } from '../_components/Footer';
import { ThemePicker } from '../_components/ThemePicker';
import { TopNav } from '../_components/TopNav';

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <DocsAppearance>
      <TopNav />
      <main>{children}</main>
      <ThemePicker />
      <Footer />
    </DocsAppearance>
  );
}
