import { describe, it, expect } from 'vitest'
import {
  isPlaceholderContactAddress,
  isPlaceholderContactPhone,
  normalizePublicContact,
} from './contact-normalization'
import { STOREFRONT_CONTACT } from './storefront-copy'

describe('contact-normalization', () => {
  it('detects placeholder addresses', () => {
    expect(isPlaceholderContactAddress('')).toBe(true)
    expect(isPlaceholderContactAddress('ZA')).toBe(true)
    expect(isPlaceholderContactAddress(' za ')).toBe(true)
    expect(isPlaceholderContactAddress('South Africa')).toBe(true)
    expect(isPlaceholderContactAddress(STOREFRONT_CONTACT.collectionAddress)).toBe(false)
  })

  it('detects blank phone', () => {
    expect(isPlaceholderContactPhone('')).toBe(true)
    expect(isPlaceholderContactPhone('  ')).toBe(true)
    expect(isPlaceholderContactPhone('072 523 5515')).toBe(false)
  })

  it('falls back to Seeds contact when phone blank or address is ZA', () => {
    const normalized = normalizePublicContact({
      email: 'django.python.pro@gmail.com',
      phone: '',
      address: 'ZA',
    })
    expect(normalized.phone).toBe(STOREFRONT_CONTACT.phoneFooter)
    expect(normalized.address).toBe(STOREFRONT_CONTACT.collectionAddress)
  })

  it('keeps valid API contact when present', () => {
    const normalized = normalizePublicContact({
      email: 'shop@example.com',
      phone: '011 555 0100',
      address: '1 Main Rd, Cape Town',
    })
    expect(normalized).toEqual({
      email: 'shop@example.com',
      phone: '011 555 0100',
      address: '1 Main Rd, Cape Town',
    })
  })
})