import type { Rule, RuleTable } from './engine/rules.ts';

/** Dark action text on the cyan fill, or white where the fill is too dark. */
const label: Rule = {
  readable: ['#102F39', '#ffffff'],
  on: 'primary-background',
};

const darker = (of: string, amount: number): Rule => ({
  mix: [of, '#000000'],
  amount,
});
const lighter = (of: string, amount: number): Rule => ({
  mix: [of, '#ffffff'],
  amount,
});
/** `amount`% of `of`, the rest `target`: a state paint, or a color between two others. */
const toward = (of: string, target: string, amount: number): Rule => ({
  mix: [of, target],
  amount,
});

const light = {
  background: { fixed: '#F5FAFC' },
  container: { fixed: '#FFFFFF' },
  popover: { fixed: '#FFFFFF' },
  muted: { fixed: '#E7F2F6' },
  'secondary-background': { fixed: '#E7F2F6' },
  disabled: { fixed: '#E7F2F6' },
  'background-hover': { fixed: '#D7EBF2' },
  'background-active': { fixed: '#C4E2EC' },
  overlay: { fixed: 'rgb(10 35 44 / 0.44)' },
  foreground: { fixed: '#14303B' },
  'muted-foreground': { fixed: '#476674' },
  'disabled-foreground': { fixed: '#476674' },
  'border-default': { fixed: '#CCDEE6' },
  'focus-default': darker('brand', 58),

  'control-background': { fixed: '#FFFFFF' },
  'control-border': { fixed: '#648793' },

  'primary-background': { brand: true },
  'primary-background-hover': darker('brand', 94),
  'primary-background-active': darker('brand', 87),
  'primary-foreground': label,
  'primary-subtle-foreground': darker('brand', 54),
  'primary-subtle-foreground-hover': toward(
    'primary-subtle-foreground',
    'foreground',
    75
  ),
  'primary-subtle-foreground-active': toward(
    'primary-subtle-foreground',
    'foreground',
    50
  ),

  'error-background': { fixed: '#A62535' },
  'error-background-hover': { fixed: '#8D1D2B' },
  'error-background-active': { fixed: '#741724' },
  'error-foreground': { fixed: '#FFFFFF' },
  'error-border': { fixed: '#A62535' },
  'error-subtle-foreground': { fixed: '#A62535' },
  'error-subtle': { fixed: '#FCECEF' },
  'error-subtle-hover': toward('error-subtle', 'error-border', 92),
  'error-subtle-active': toward('error-subtle', 'error-border', 84),

  'success-subtle-foreground': { fixed: '#17623D' },
  'success-subtle': { fixed: '#E6F4EC' },
  'warning-subtle-foreground': { fixed: '#785000' },
  'warning-subtle': { fixed: '#FFF3D8' },
} satisfies Record<string, Rule>;

/** Every color token. The dark table must set each one. */
export type ColorToken = keyof typeof light;

const dark: Record<ColorToken, Rule> = {
  background: { fixed: '#101C22' },
  container: { fixed: '#192930' },
  popover: { fixed: '#192930' },
  muted: { fixed: '#223943' },
  'secondary-background': { fixed: '#223943' },
  disabled: { fixed: '#223943' },
  'background-hover': { fixed: '#2B4855' },
  'background-active': { fixed: '#355867' },
  overlay: { fixed: 'rgb(0 0 0 / 0.64)' },
  foreground: { fixed: '#ECF7FA' },
  'muted-foreground': { fixed: '#A9C5D0' },
  'disabled-foreground': { fixed: '#A9C5D0' },
  'border-default': { fixed: '#3C5A66' },
  'focus-default': lighter('brand', 59),

  'control-background': { fixed: '#13242C' },
  'control-border': { fixed: '#769DAA' },

  'primary-background': toward(
    'primary-background-hover',
    'primary-background-active',
    73
  ),
  'primary-background-hover': { step: '200' },
  'primary-background-active': { step: '300' },
  'primary-foreground': label,
  'primary-subtle-foreground': toward(
    'primary-background-hover',
    'foreground',
    85
  ),
  'primary-subtle-foreground-hover': toward(
    'primary-subtle-foreground',
    'foreground',
    75
  ),
  'primary-subtle-foreground-active': toward(
    'primary-subtle-foreground',
    'foreground',
    50
  ),

  'error-background': { fixed: '#FFACB4' },
  'error-background-hover': { fixed: '#FFC1C7' },
  'error-background-active': { fixed: '#F7909C' },
  'error-foreground': { fixed: '#351019' },
  'error-border': { fixed: '#FFACB4' },
  'error-subtle-foreground': { fixed: '#FFACB4' },
  'error-subtle': { fixed: '#3C1E27' },
  'error-subtle-hover': toward('error-subtle', 'error-border', 92),
  'error-subtle-active': toward('error-subtle', 'error-border', 84),

  'success-subtle-foreground': { fixed: '#9BE1B8' },
  'success-subtle': { fixed: '#17382B' },
  'warning-subtle-foreground': { fixed: '#F4D28E' },
  'warning-subtle': { fixed: '#3B301A' },
};

export const rules: RuleTable = { light, dark };
