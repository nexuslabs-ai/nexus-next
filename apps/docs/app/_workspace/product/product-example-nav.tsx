import Link from 'next/link';

export function ProductExampleNav({
  current,
}: {
  current: 'sodium' | 'lime' | 'quartz' | 'glaze';
}) {
  return (
    <nav
      aria-label="Product examples"
      className="nx:mb-6 nx:flex nx:flex-wrap nx:gap-4 nx:typography-label-small"
    >
      <Link
        href="/playground/product"
        aria-current={current === 'sodium' ? 'page' : undefined}
        className="nx:text-primary-subtle-foreground nx:underline"
      >
        Sodium · Backfill
      </Link>
      <Link
        href="/playground/product/lime"
        aria-current={current === 'lime' ? 'page' : undefined}
        className="nx:text-primary-subtle-foreground nx:underline"
      >
        Lime · Home
      </Link>
      <Link
        href="/playground/product/quartz"
        aria-current={current === 'quartz' ? 'page' : undefined}
        className="nx:text-primary-subtle-foreground nx:underline"
      >
        Quartz · Prompt release
      </Link>
      <Link
        href="/playground/product/glaze"
        aria-current={current === 'glaze' ? 'page' : undefined}
        className="nx:text-primary-subtle-foreground nx:underline"
      >
        Glaze · Book a table
      </Link>
    </nav>
  );
}
