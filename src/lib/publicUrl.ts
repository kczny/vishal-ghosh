/** Resolve a file in `public/` against Vite's `base`, including subdirectory deploys. */
export function publicUrl(path: string): string {
  const base = import.meta.env.BASE_URL || './';
  return `${base}${path.replace(/^\//, '')}`;
}
