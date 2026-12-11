# Lime reference adaptation

Pinned on 11 December 2026. Read [the original index](sources/lime/index.md),
all eight foundation Markdown pages, and component-button/input/card/dialog.md
alongside the executable declarations in sources/lime/extracted. The manifest
records response hashes and provenance. This document defines the supported local
adaptation; it does not replace or rewrite upstream evidence.

## Mapping and boundaries

One source-selected look; React 19, native controls and Radix Dialog are retained.
Button default maps to primary; secondary, outline, ghost, destructive and link
map to their namesakes. Error is a derived danger-tint action; dashed derives from
outline. Solid has no existing key and is unsupported, not renamed as secondary.
Input bordered maps to Input. Borderless, ghost, mono and the complete InputGroup
composition are derived. All three sizes map sm/default/lg to sm/md/lg.
Card frame maps to surface; panel maps to outline. Header actions, metadata,
rows, divided bodies and flush content are derived. Raised, glow and interactive
Cards are unsupported. Dialog sizes map sm/default/lg to 384/480/640px.
No new public parts, variants or behavior are introduced.

## Deliberate adaptations

- Label and field associations remain native htmlFor/id, not upstream Field.
- Pending keeps the existing native-disabled policy and stable accessible name.
  A centered CSS arc replaces the visible content; upstream's spinner-plus-label
  anatomy and focusable pending are not implemented. This is derived, not exact.
- The close control remains in the header DOM and is placed at the panel corner;
  reading order remains title, description, close, body and footer.
- Dialog keeps a scrolling body with visible header/footer and the approved
  calc(100svh - 64px) cap, rather than upstream's whole-panel dvh-minus-32px scroll.
- Explicit preferences replace OS detection. Reduced motion stops press scale,
  entry scale, transitions and spinner. Browser-default scrollbars remain.
- No coarse-pointer 16px override. Source 14/14/16px fields remain the same across
  environments. Real-iPhone zoom and keyboard visibility remain unverified.
- Controls use source heights as minima and grow with enlarged text instead of
  clipping at upstream fixed heights. An unconditional transparent outline on
  focus survives forced colors; no authored forced-colors query is introduced.
- Existing shared glyphs are retained; Carbon glyph fidelity is not claimed.

## Conflicts resolved from executable evidence

The index bans lime Card fills, while Card permits one glow Card: out of scope.
Radius-panel's comment names Dialog at 16px, but Dialog and its rule use
radius-sheet (24px): use 24px. A glow-accent comment mentions white dark text;
tokens and the current color page specify near-black in both modes: use tokens.
The repository snapshot is a provenance/license pin, not a claim that the live
registry responses were built from that Git commit. Response hashes govern this
adaptation. No source values are changed to satisfy contrast targets.

## Appendix A — exact effective source values

These values were transcribed mechanically from the pinned theme response, with
dark inheriting unchanged light declarations. Names are prefixed --nx-lime- only
at emission. Text scaling and semantic bindings are explicitly separate.

| Source token | Light | Dark |
| --- | --- | --- |
| `--page` | `#ffffff` | `#0e0e0c` |
| `--surface` | `#f6f5f2` | `#1a1a17` |
| `--surface-2` | `#efeeea` | `#262622` |
| `--surface-3` | `#e6e4df` | `#32322d` |
| `--raised` | `#ffffff` | `#1f1f1c` |
| `--field` | `#f6f5f2` | `#1a1a17` |
| `--scrim` | `rgb(15 15 13 / 0.5)` | `rgb(0 0 0 / 0.64)` |
| `--fg` | `#0f0f0d` | `#f4f3ee` |
| `--fg-2` | `#4a4943` | `#c9c7be` |
| `--fg-3` | `#6b6a63` | `#9a9890` |
| `--fg-disabled` | `#a6a49b` | `#5e5d57` |
| `--fg-inverse` | `#ffffff` | `#0f0f0d` |
| `--on-accent` | `#0f0f0d` | `#0f0f0d` |
| `--glow-accent-fg` | `#0f0f0d` | `#0f0f0d` |
| `--line` | `#e6e4df` | `#2e2e29` |
| `--line-strong` | `#cfcdc6` | `#3f3f39` |
| `--control` | `#85827a` | `#8a8880` |
| `--ink` | `#0f0f0d` | `#f4f3ee` |
| `--ink-hover` | `#2a2a26` | `#e1dfd7` |
| `--ink-active` | `#3f3f3a` | `#cfcdc4` |
| `--accent` | `#e4f222` | `#cad649` |
| `--accent-hover` | `#d6e41a` | `#d6e262` |
| `--accent-active` | `#c4d211` | `#bac534` |
| `--accent-wash` | `#f5f9c4` | `#2b2e0c` |
| `--accent-line` | `#7c8700` | `#cad649` |
| `--ring` | `var(--accent-line)` | `var(--accent-line)` |
| `--success` | `#1e8e4a` | `#4ade80` |
| `--success-tint` | `#e5f5ea` | `#12281a` |
| `--success-text` | `#17703a` | `#6ee79b` |
| `--warn` | `#c27a00` | `#ffb224` |
| `--warn-tint` | `#fff3d6` | `#2e2209` |
| `--warn-text` | `#8a5200` | `#ffc85c` |
| `--danger` | `#d93636` | `#e5484d` |
| `--danger-hover` | `#c02c2c` | `#d33a3f` |
| `--danger-tint` | `#fdebeb` | `#2d1415` |
| `--on-danger` | `#ffffff` | `#0f0f0d` |
| `--danger-text` | `#b42323` | `#ff8a8a` |
| `--shadow-ink` | `40 36 20` | `0 0 0` |
| `--shadow-card` | `0 1px 2px rgb(var(--shadow-ink) / 0.06), 0 1px 1px rgb(var(--shadow-ink) / 0.04)` | `0 1px 2px rgb(var(--shadow-ink) / 0.4)` |
| `--shadow-menu` | `0 8px 24px -6px rgb(var(--shadow-ink) / 0.16), 0 2px 6px rgb(var(--shadow-ink) / 0.06)` | `0 8px 24px -6px rgb(var(--shadow-ink) / 0.6), 0 0 0 1px var(--line)` |
| `--shadow-overlay` | `0 24px 48px -12px rgb(var(--shadow-ink) / 0.24), 0 4px 12px rgb(var(--shadow-ink) / 0.08)` | `0 24px 48px -12px rgb(var(--shadow-ink) / 0.7), 0 0 0 1px var(--line)` |
| `--thumb` | `#ffffff` | `#ffffff` |
| `--switch-on` | `var(--accent)` | `var(--accent)` |
| `--switch-on-thumb` | `var(--thumb)` | `var(--thumb)` |
| `--shadow-thumb` | `0 2px 5px rgb(var(--shadow-ink) / 0.1), 0 1px 1px rgb(var(--shadow-ink) / 0.07), 0 0 0 0.5px rgb(var(--shadow-ink) / 0.1)` | `0 2px 5px rgb(0 0 0 / 0.22), 0 1px 1px rgb(0 0 0 / 0.16), 0 0 0 0.5px rgb(0 0 0 / 0.2)` |
| `--glow-accent-from` | `#dbec1c` | `#c2cd3f` |
| `--glow-accent-to` | `#f6ff7c` | `#d1e376` |
| `--glow-accent-edge` | `rgb(255 255 255 / 0.7)` | `rgb(255 255 255 / 0.3)` |
| `--glow-accent-bloom` | `rgb(255 255 255 / 0.28)` | `rgb(255 255 255 / 0.12)` |
| `--glow-accent-cast` | `112 120 20` | `0 0 0` |
| `--glow-accent-light` | `1` | `0.25` |
| `--glow-accent-from-lit` | `#e4f42c` | `#c8d447` |
| `--glow-accent-to-lit` | `#faff9c` | `#d8e983` |
| `--glow-accent-edge-lit` | `rgb(255 255 255 / 0.9)` | `rgb(255 255 255 / 0.45)` |
| `--glow-accent-bloom-lit` | `rgb(255 255 255 / 0.4)` | `rgb(255 255 255 / 0.18)` |
| `--glow-accent-from-press` | `#c8d915` | `#b7c230` |
| `--glow-accent-to-press` | `#e6f24a` | `#c6d65f` |
| `--glow-danger-from` | `#a31f1f` | `#da474c` |
| `--glow-danger-to` | `#c42b2b` | `#f36a6f` |
| `--glow-danger-edge` | `rgb(255 255 255 / 0.4)` | `rgb(255 255 255 / 0.5)` |
| `--glow-danger-bloom` | `rgb(255 255 255 / 0.16)` | `rgb(255 255 255 / 0.2)` |
| `--glow-danger-cast` | `130 30 30` | `0 0 0` |
| `--glow-danger-light` | `0.4` | `1` |
| `--glow-danger-from-lit` | `#b02424` | `#e45a5f` |
| `--glow-danger-to-lit` | `#d03333` | `#f98285` |
| `--glow-danger-edge-lit` | `rgb(255 255 255 / 0.6)` | `rgb(255 255 255 / 0.75)` |
| `--glow-danger-bloom-lit` | `rgb(255 255 255 / 0.24)` | `rgb(255 255 255 / 0.3)` |
| `--glow-danger-from-press` | `#8a1818` | `#d24449` |
| `--glow-danger-to-press` | `#a82121` | `#ec6368` |
| `--glow-success-from` | `#136b35` | `#27a75d` |
| `--glow-success-to` | `#1a8445` | `#55d88a` |
| `--glow-success-edge` | `rgb(255 255 255 / 0.4)` | `rgb(255 255 255 / 0.5)` |
| `--glow-success-bloom` | `rgb(255 255 255 / 0.16)` | `rgb(255 255 255 / 0.2)` |
| `--glow-success-cast` | `20 100 55` | `0 0 0` |
| `--glow-success-light` | `0.4` | `1` |
| `--glow-success-fg` | `#ffffff` | `#0f0f0d` |
| `--glow-success-from-lit` | `#126f39` | `#32b96b` |
| `--glow-success-to-lit` | `#1a8445` | `#68e49b` |
| `--glow-success-edge-lit` | `rgb(255 255 255 / 0.6)` | `rgb(255 255 255 / 0.75)` |
| `--glow-success-bloom-lit` | `rgb(255 255 255 / 0.24)` | `rgb(255 255 255 / 0.3)` |
| `--glow-success-from-press` | `#0f5a2b` | `#1f8f4d` |
| `--glow-success-to-press` | `#157038` | `#43bf74` |
| `--font-sans` | `"Hanken Grotesk", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif` | `"Hanken Grotesk", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif` |
| `--font-mono` | `ui-monospace, "SF Mono", Menlo, Consolas, monospace` | `ui-monospace, "SF Mono", Menlo, Consolas, monospace` |
| `--text-xs` | `12px` | `12px` |
| `--text-sm` | `14px` | `14px` |
| `--text-base` | `16px` | `16px` |
| `--text-lg` | `18px` | `18px` |
| `--text-xl` | `22px` | `22px` |
| `--text-2xl` | `28px` | `28px` |
| `--text-3xl` | `36px` | `36px` |
| `--leading-tight` | `1.2` | `1.2` |
| `--leading-snug` | `1.35` | `1.35` |
| `--leading-normal` | `1.5` | `1.5` |
| `--tracking-tight` | `-0.01em` | `-0.01em` |
| `--weight-normal` | `400` | `400` |
| `--weight-medium` | `500` | `500` |
| `--weight-semibold` | `600` | `600` |
| `--control-sm` | `32px` | `32px` |
| `--control-md` | `40px` | `40px` |
| `--control-lg` | `48px` | `48px` |
| `--radius-sm` | `6px` | `6px` |
| `--radius-md` | `10px` | `10px` |
| `--radius-field` | `12px` | `12px` |
| `--radius-panel` | `16px` | `16px` |
| `--radius-sheet` | `24px` | `24px` |
| `--radius-control` | `999px` | `999px` |
| `--dur-instant` | `80ms` | `80ms` |
| `--dur-fast` | `140ms` | `140ms` |
| `--dur-base` | `200ms` | `200ms` |
| `--dur-slow` | `280ms` | `280ms` |
| `--dur-spin` | `900ms` | `900ms` |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| `--ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | `cubic-bezier(0.4, 0, 1, 1)` |
| `--scale-enter` | `0.97` | `0.97` |
| `--scale-press` | `0.98` | `0.98` |
| `--z-dialog` | `40` | `40` |
| `--z-popover` | `50` | `50` |
| `--z-toast` | `60` | `60` |
| `--overlay-sm` | `384px` | `384px` |
| `--overlay` | `480px` | `480px` |
| `--overlay-lg` | `640px` | `640px` |
| `--popover` | `320px` | `320px` |
| `--sheet` | `400px` | `400px` |
| `--popup-max` | `320px` | `320px` |
| `--focus-offset` | `2px` | `2px` |
| `--line-focus` | `2px` | `2px` |
| `--scrollbar-thumb` | `var(--line-strong)` | `var(--line-strong)` |
