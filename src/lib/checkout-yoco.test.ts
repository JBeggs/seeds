import { describe, it, expect } from 'vitest'
import {
  YOCO_MINIMUM_ORDER_TOTAL_ZAR,
  buildYocoSuccessReturnUrl,
  hasTerminalUnpaidStatus,
  isBelowYocoMinimumOrderTotal,
  isYocoPaymentConfirmed,
  resolveYocoCheckoutSuccessUiState,
  shouldClearCartAfterYocoReturn,
} from './checkout-yoco'

describe('checkout-yoco', () => {
  it('enforces R2.00 minimum before checkout', () => {
    expect(YOCO_MINIMUM_ORDER_TOTAL_ZAR).toBe(2)
    expect(isBelowYocoMinimumOrderTotal(1.99)).toBe(true)
    expect(isBelowYocoMinimumOrderTotal(2)).toBe(false)
    expect(isBelowYocoMinimumOrderTotal(2.01)).toBe(false)
  })

  it('builds success URL with encoded orderId query', () => {
    expect(buildYocoSuccessReturnUrl('https://seeds-iota.vercel.app', 'ORD-2026/1')).toBe(
      'https://seeds-iota.vercel.app/checkout/success?orderId=ORD-2026%2F1',
    )
  })

  it('detects terminal unpaid statuses', () => {
    expect(hasTerminalUnpaidStatus('processing', 'failed')).toBe(true)
    expect(hasTerminalUnpaidStatus('cancelled', 'pending')).toBe(true)
    expect(hasTerminalUnpaidStatus('confirmed', 'refunded')).toBe(true)
    expect(hasTerminalUnpaidStatus('confirmed', 'completed')).toBe(false)
  })

  it('classifies success page UI states', () => {
    expect(resolveYocoCheckoutSuccessUiState(null, null, false)).toBe('missing_order_id')
    expect(resolveYocoCheckoutSuccessUiState('ORD-1', null, true)).toBe('fetch_error')
    expect(
      resolveYocoCheckoutSuccessUiState('ORD-1', { status: 'confirmed', payment_status: 'completed' }, false),
    ).toBe('paid')
    expect(
      resolveYocoCheckoutSuccessUiState('ORD-1', { status: 'pending', payment_status: 'pending' }, false),
    ).toBe('pending')
    expect(
      resolveYocoCheckoutSuccessUiState('ORD-1', { status: 'cancelled', payment_status: 'pending' }, false),
    ).toBe('cancelled_or_failed')
  })

  it('clears cart only when payment is confirmed and not terminal unpaid', () => {
    expect(shouldClearCartAfterYocoReturn({ payment_status: 'completed', status: 'confirmed' })).toBe(
      true,
    )
    expect(shouldClearCartAfterYocoReturn({ payment_status: 'pending', status: 'pending' })).toBe(false)
    expect(shouldClearCartAfterYocoReturn({ payment_status: 'completed', status: 'cancelled' })).toBe(
      false,
    )
    expect(isYocoPaymentConfirmed('paid')).toBe(true)
  })
})