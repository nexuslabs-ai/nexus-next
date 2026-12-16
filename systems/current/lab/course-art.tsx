import type { CourseArtName, CourseImage } from './course-fixture.ts';

// Original geometric drawings on a 160 by 90 (16:9) grid, painted only with
// the scope's color tokens, so each follows the brand and the mode. The
// neutral washes swap their light-to-dark order between modes, so every shade
// is the action text color (dark in both modes) over what lies below it, or
// the pressed action fill over the action fill.
const paperClasses = 'nx:[fill:var(--nx-color-muted)]';
const ruleClasses =
  'nx:[fill:none] nx:[stroke:var(--nx-color-border-default)] nx:[stroke-width:1]';
const groundClasses =
  'nx:[fill:var(--nx-color-primary-foreground)] nx:[fill-opacity:0.12]';
const shadowClasses =
  'nx:[fill:var(--nx-color-primary-foreground)] nx:[fill-opacity:0.4]';
const brandClasses = 'nx:[fill:var(--nx-color-primary-background)]';
const brandShadeClasses = 'nx:[fill:var(--nx-color-primary-background-active)]';
const lampClasses =
  'nx:[fill:var(--nx-color-primary-background)] nx:[stroke:var(--nx-color-primary-subtle-foreground)] nx:[stroke-width:3]';
const strokeClasses =
  'nx:[fill:none] nx:[stroke:var(--nx-color-primary-subtle-foreground)] nx:[stroke-width:4] nx:[stroke-linecap:round] nx:[stroke-linejoin:round]';
const marginClasses =
  'nx:[fill:none] nx:[stroke:var(--nx-color-primary-background)] nx:[stroke-width:2]';
const tipClasses = 'nx:[fill:var(--nx-color-primary-foreground)]';
const svgClasses = 'nx:block nx:h-full nx:w-full';

const RULED_LINES = [18, 36, 54, 72];

function RuledPaper() {
  return (
    <>
      <rect width="160" height="90" className={paperClasses} />
      {RULED_LINES.map((y) => (
        <path key={y} d={`M0 ${y}H160`} className={ruleClasses} />
      ))}
    </>
  );
}

/** A sphere lit from the upper left, its core shadow and its cast shadow. */
function Shading() {
  return (
    <>
      <RuledPaper />
      <rect y="62" width="160" height="28" className={groundClasses} />
      <ellipse cx="94" cy="66" rx="36" ry="7" className={shadowClasses} />
      <circle cx="72" cy="44" r="22" className={brandClasses} />
      <path
        d="M72 22a22 22 0 0 1 0 44a14 22 0 0 0 0-44z"
        className={brandShadeClasses}
      />
      <circle cx="22" cy="16" r="6" className={lampClasses} />
    </>
  );
}

/** A looping pen stroke between the rules, beside a margin, over a pencil. */
function Lettering() {
  return (
    <>
      <RuledPaper />
      <path d="M24 0V90" className={marginClasses} />
      <path
        d="M36 54c10-2 18-14 16-26c-2-8-10-6-10 2c0 12 6 24 14 24c10 0 12-18 22-18c6 0 6 8 2 10c-6 4-8-6-2-10c8-6 18 2 22 8c4 6 10 8 16 6"
        className={strokeClasses}
      />
      <path d="M58 76L128 66L130 72L60 82z" className={brandClasses} />
      <path d="M58 76L48 80L60 82z" className={tipClasses} />
    </>
  );
}

const drawings: Record<CourseArtName, () => React.JSX.Element> = {
  shading: Shading,
  lettering: Lettering,
};

/** A course's 16:9 drawing, named by its alt text. */
export function CourseArt({ image }: { image: CourseImage }) {
  const Drawing = drawings[image.art];
  return (
    <svg
      role="img"
      aria-label={image.alt}
      viewBox="0 0 160 90"
      preserveAspectRatio="xMidYMid slice"
      className={svgClasses}
    >
      <Drawing />
    </svg>
  );
}
