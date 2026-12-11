import { createContext, useContext } from 'react';

/** Undefined outside a scope. Null inside one until its portal element mounts. */
export const PortalContext = createContext<HTMLElement | null | undefined>(
  undefined
);

/**
 * Returns the scope's portal element, which carries the scope's mode and
 * preferences. Returns undefined outside a scope, and null inside one before
 * the element mounts.
 */
export function usePortalContainer(): HTMLElement | null | undefined {
  return useContext(PortalContext);
}
