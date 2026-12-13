import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

const utilityNames = [
  'focus-outline',
  'focus-inset',
  'button-base',
  'button-state',
  'pending-arc',
  'pending-label',
  'show-after-state',
  'hit-area',
  'field',
  'field-input',
  'dialog-presence',
  'scrim-presence',
] as const;

type UtilityName = (typeof utilityNames)[number];

/** Each style-block utility is its own class group, so a repeat collapses to one. */
const classGroups = Object.fromEntries(
  utilityNames.map((name) => [name, [name]])
) as Record<UtilityName, string[]>;

const twMerge = extendTailwindMerge<UtilityName>({
  prefix: 'nx',
  extend: { classGroups },
});

/** Combines class names with clsx and merges conflicting `nx:` utilities. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
