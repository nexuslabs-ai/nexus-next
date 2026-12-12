/** The brand colors this system can be built from. The first is the system's own. */
export const brands = [
  { name: 'yellow', value: '#ffd400' },
  { name: 'navy', value: '#1e3a8a' },
  { name: 'blue', value: '#2563eb' },
  { name: 'violet', value: '#7c3aed' },
] as const satisfies readonly { name: string; value: string }[];

export type BrandName = (typeof brands)[number]['name'];
