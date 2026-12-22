/** Yoco online checkout minimum (ZAR). Validated before create-from-cart. */
export const YOCO_MINIMUM_ORDER_TOTAL_ZAR = 2

const TERMINAL_UNPAID = new Set(['cancelled', 'failed', 'refunded'])

function norm(value: string | undefined | null): string {
  return String(value ?? '')
    .trim()
    .toLowerCase()
}

export function isBelowYocoMinimumOrderTotal(total: number): boolean {
  if (!Number.isFinite(total)) return true
  return total < YOCO_MINIMUM_ORDER_TOTAL_ZAR
}

export function hasTerminalUnpaidStatus(status?: string | null, paymentStatus?: string | null): boolean {
  const s = norm(status)
  const p = norm(paymentStatus)
  if (s && TERMINAL_UNPAID.has(s)) return true
  if (p && TERMINAL_UNPAID.has(p)) return true
  return false
}

export function isYocoPaymentConfirmed(paymentStatus?: string | null): boolean {
  const p = norm(paymentStatus)
  return p === 'completed' || p === 'paid'
}

export type YocoCheckoutSuccessUiState =
  | 'loading'
  | 'missing_order_id'
  | 'fetch_error'
  | 'paid'
  | 'pending'
  | 'cancelled_or_failed'

export type YocoOrderSnapshot = {
  status?: string | null
  payment_status?: string | null
}

export function resolveYocoCheckoutSuccessUiState(
  orderIdParam: string | null | undefined,
  order: YocoOrderSnapshot | null | undefined,
  fetchFailed: boolean,
): YocoCheckoutSuccessUiState {
  if (!orderIdParam?.trim()) return 'missing_order_id'
  if (fetchFailed) return 'fetch_error'
  if (!order) return 'fetch_error'
  if (hasTerminalUnpaidStatus(order.status, order.payment_status)) return 'cancelled_or_failed'
  if (isYocoPaymentConfirmed(order.payment_status)) return 'paid'
  return 'pending'
}

/** Clear cart only after a confirmed payment and no cancelled/failed/refunded flags. */
export function shouldClearCartAfterYocoReturn(order: YocoOrderSnapshot | null | undefined): boolean {
  if (!order) return false
  if (hasTerminalUnpaidStatus(order.status, order.payment_status)) return false
  return isYocoPaymentConfirmed(order.payment_status)
}

export function buildYocoSuccessReturnUrl(siteOrigin: string, orderNumber: string): string {
  const base = siteOrigin.replace(/\/$/, '')
  return `${base}/checkout/success?orderId=${encodeURIComponent(orderNumber)}`
}