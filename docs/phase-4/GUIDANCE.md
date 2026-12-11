# Phase 4 guidance and source verification

- `nxds-docs-mcp` was absent from the available tools on 11 December 2026.
- Modern-web-guidance query: "accessible modal dialog scroll focus trap CSS exit
  animation". The offline CLI returned ENOTCACHED for the registry metadata;
  no package was installed or upgraded for research.
- Read bundled `.agents/skills/modern-web-guidance/guides/ui-behaviors/platform-controls-dismiss-dialog.md`.
  Its native dialog platform-dismiss advice does not justify replacing the approved
  Radix primitive or adding environment queries. Ordinary Escape/close/backdrop
  behavior remains Radix behavior; mobile-back-gesture parity is not claimed.
- Official fallback: [Radix Dialog](https://www.radix-ui.com/primitives/docs/components/dialog)
  and [animation](https://www.radix-ui.com/primitives/docs/guides/animation).
  The current website describes Dialog 1.2.0; installed 1.1.15 was inspected in
  `node_modules/@radix-ui/react-dialog/dist/index.mjs`. It wraps content and overlay
  in Presence, traps focus while open, returns focus through onCloseAutoFocus,
  and accepts a portal container. Installed Presence waits on animationName.
- Pinned `recipes/sources/sodium/{dialog,overlay,portal,theme}.json` supply the
  visual target. The modal has no directional translate. The panel uses house
  ease-out then ease-in; the scrim uses Tailwind ease-out for both directions.
  Installed Tailwind 4.3.0 `theme.css` defines that curve as
  `cubic-bezier(0, 0, 0.2, 1)`. It is authored explicitly in the recipe so it does
  not inherit an nxds root easing token.
- Retain interruptible opacity transitions and a component-owned, unread-property
  presence animation. Reduced-motion duration comes from the scoped preference.
  The shared portal lifecycle is unchanged. Production checks measure geometry,
  easing, duration, exit presence, interrupted reopening, scrolling and cleanup.
- Project policy selects svh instead of the reference dvh, explicit preferences
  instead of OS detection, no new environment queries, and browser scrollbars.
