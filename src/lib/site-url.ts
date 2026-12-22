/**
 * Canonical public storefront origin for metadata, OG images, and payment return URLs.
 * Never uses VERCEL_URL (preview hosts break share cards and Yoco returns).
 */
export const DEFAULT_PUBLIC_SITE_URL = 'https://seeds-iota.vercel.app'

export function resolvePublicSiteUrl(): string {
  const fromEnv = (process.env.NEXT_PUBLIC_SITE_URL || '').trim().replace(/\/$/, '')
  if (fromEnv) {
    if (/^https?:\/\//i.test(fromEnv)) return fromEnv.replace(/\/$/, '')
    return `https://${fromEnv}`.replace(/\/$/, '')
  }
  return DEFAULT_PUBLIC_SITE_URL
}

/** Returns metadataBase-compatible URL (with trailing semantics for `new URL(path, base)`). */
export function resolveMetadataBaseUrl(): URL {
  return new URL(`${resolvePublicSiteUrl()}/`)
}