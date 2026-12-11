import type { NxdsAppearancePrefs } from '@nxds/core/preferences';

import { Button } from '@/components/button/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardMeta,
  CardRow,
  CardTitle,
} from '@/components/card/card';
import { Input } from '@/components/input/input';
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from '@/components/input-group/input-group';
import { LookScope } from '@/looks/look-scope';

const variants = [
  'default',
  'secondary',
  'outline',
  'ghost',
  'destructive',
  'link',
  'error',
  'dashed',
] as const;

/** Diagnostic comparisons are intentionally a gallery, not a consumer screen. */
export function LimeProof({
  preferences,
}: {
  preferences: Partial<NxdsAppearancePrefs>;
}) {
  return (
    <section
      id="lime-gallery"
      aria-label="Lime reference and derived review"
      className="nx:mx-auto nx:[max-width:1100px] nx:[padding:24px]"
    >
      <h2>Reference and derived styles</h2>
      <p>
        Source mappings and extensions shown together. The repeated primary
        actions below are comparison fixtures.
      </p>
      <div className="nx:grid nx:grid-cols-1 nx:md:grid-cols-2 nx:gap-4">
        {(['light', 'dark'] as const).map((mode) => (
          <div key={mode} data-lime-mode={mode}>
            <LookScope
              mode={mode}
              preferences={preferences}
              className="nx:[padding:24px]"
            >
              <h3>{mode === 'light' ? 'Light' : 'Dark'}</h3>
              <div className="nx:flex nx:flex-col nx:gap-6">
                {variants.map((variant) => (
                  <div key={variant} data-lime-variant={variant}>
                    <p>
                      {variant} ·{' '}
                      {['error', 'dashed'].includes(variant)
                        ? 'derived'
                        : 'source material'}
                    </p>
                    <div className="nx:flex nx:flex-wrap nx:gap-3">
                      <Button variant={variant}>Save settings</Button>
                      <Button variant={variant} disabled>
                        Unavailable
                      </Button>
                      <Button variant={variant} loading>
                        Save settings
                      </Button>
                    </div>
                  </div>
                ))}
                <div
                  className="nx:flex nx:flex-wrap nx:items-center nx:gap-3"
                  data-lime-sizes=""
                >
                  <Button size="sm">Small action</Button>
                  <Button size="default">Default action</Button>
                  <Button size="lg">Large action</Button>
                </div>
                {(['bordered', 'borderless', 'ghost'] as const).map(
                  (variant) => (
                    <div
                      key={variant}
                      data-lime-field={variant}
                      className="nx:flex nx:flex-col nx:gap-3"
                    >
                      <p>
                        {variant} ·{' '}
                        {variant === 'bordered'
                          ? 'source field'
                          : 'derived field'}
                      </p>
                      <Input
                        variant={variant}
                        aria-label={`${mode} ${variant} field`}
                        placeholder="Vacation fund"
                      />
                      <Input
                        variant={variant}
                        aria-label={`${mode} ${variant} invalid`}
                        aria-invalid
                        defaultValue="Needs a correction"
                      />
                      <Input
                        variant={variant}
                        aria-label={`${mode} ${variant} disabled`}
                        disabled
                        defaultValue="Unavailable"
                      />
                      <Input
                        variant={variant}
                        aria-label={`${mode} ${variant} read only`}
                        readOnly
                        defaultValue="Read only"
                      />
                    </div>
                  )
                )}
                <div
                  data-lime-group=""
                  className="nx:flex nx:flex-col nx:gap-3"
                >
                  <p>InputGroup · derived composition</p>
                  <InputGroup>
                    <InputGroupAddon>
                      <InputGroupText>https://</InputGroupText>
                    </InputGroupAddon>
                    <InputGroupInput
                      aria-label={`${mode} destination host`}
                      defaultValue="warehouse.example"
                    />
                    <InputGroupAddon align="inline-end">
                      <InputGroupButton>Copy</InputGroupButton>
                    </InputGroupAddon>
                  </InputGroup>
                </div>
                {(['frame', 'panel'] as const).map((variant) => (
                  <Card key={variant} variant={variant}>
                    <CardHeader>
                      <CardTitle>
                        {variant === 'frame'
                          ? 'Source surface'
                          : 'Source outline'}
                      </CardTitle>
                      <CardDescription>
                        Quiet content and a single shared action.
                      </CardDescription>
                      <CardMeta>Metadata is a derived part</CardMeta>
                    </CardHeader>
                    <CardContent padding="none">
                      <CardRow>
                        <span>Connection</span>
                        <span>Ready</span>
                      </CardRow>
                      <CardRow>
                        <span>Destination</span>
                        <span>analytics.events</span>
                      </CardRow>
                    </CardContent>
                    <CardFooter>
                      <Button variant="secondary">View connection</Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            </LookScope>
          </div>
        ))}
      </div>
    </section>
  );
}
