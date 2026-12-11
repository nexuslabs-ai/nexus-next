import { createContext, useContext } from 'react';

export const PortalContext = createContext<HTMLElement | null>(null);

/**
 * Returns the scope's portal element, which carries the scope's mode and
 * preferences. Returns null outside a scope and before the element mounts.
 */
export function usePortalContainer(): HTMLElement | null {
  return useContext(PortalContext);
}
