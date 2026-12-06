const KNOWN_APP_ROUTES = new Set([
  'zen',
  'event',
  'ad',
  'promotion',
  'services',
  'sites',
]);

/**
 * Detects subpath deployments such as GitHub Pages (`https://user.github.io/ashwika/`).
 * Returns `""` for root domains and `"/<repo>"` when hosted under a repository subpath.
 */
export function getAppBasePath(): string {
  if (typeof window === 'undefined') return '';
  const segments = window.location.pathname.split('/').filter(Boolean);
  if (segments.length === 0) return '';
  const first = segments[0];
  if (first.includes('.') || KNOWN_APP_ROUTES.has(first.toLowerCase())) {
    return '';
  }
  return `/${first}`;
}

/**
 * Resolves public static asset paths cleanly on both root domains and subpath hosts.
 */
export function assetUrl(path: string): string {
  if (!path) return path;
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }
  const base = getAppBasePath();
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (base && normalized.startsWith(`${base}/`)) {
    return normalized;
  }
  return `${base}${normalized}`;
}
