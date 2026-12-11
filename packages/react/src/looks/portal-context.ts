import { createContext } from 'react';

// undefined = ordinary document portal; null = scoped destination not mounted yet.
export const LookPortalContext = createContext<HTMLElement | null | undefined>(
  undefined
);
