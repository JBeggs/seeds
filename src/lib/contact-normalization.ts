import { STOREFRONT_CONTACT } from './storefront-copy'

export type PublicContactFields = {
  email: string
  phone: string
  address: string
}

/** True when the backend only stored a country code instead of a street address. */
export function isPlaceholderContactAddress(address: string | null | undefined): boolean {
  const trimmed = String(address ?? '').trim()
  if (!trimmed) return true
  const upper = trimmed.toUpperCase()
  return upper === 'ZA' || upper === 'ZAF' || upper === 'SOUTH AFRICA'
}

export function isPlaceholderContactPhone(phone: string | null | undefined): boolean {
  return !String(phone ?? '').trim()
}

/**
 * Merge API/site-settings contact with approved Seeds defaults when values are missing or invalid.
 */
export function normalizePublicContact(
  partial: Partial<PublicContactFields> & { email?: string },
): PublicContactFields {
  const email = String(partial.email ?? '').trim() || STOREFRONT_CONTACT.email
  const rawPhone = String(partial.phone ?? '')
  const rawAddress = String(partial.address ?? '')
  return {
    email,
    phone: isPlaceholderContactPhone(rawPhone) ? STOREFRONT_CONTACT.phoneFooter : rawPhone.trim(),
    address: isPlaceholderContactAddress(rawAddress)
      ? STOREFRONT_CONTACT.collectionAddress
      : rawAddress.trim(),
  }
}