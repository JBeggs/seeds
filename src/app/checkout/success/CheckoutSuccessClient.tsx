'use client'

import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { AlertCircle, CheckCircle, Clock, Phone, FileText, ShoppingBag, XCircle } from 'lucide-react'
import { formatMoney } from '@/lib/money'
import { ecommerceApi } from '@/lib/api'
import { useCart } from '@/contexts/CartContext'
import {
  resolveYocoCheckoutSuccessUiState,
  shouldClearCartAfterYocoReturn,
  type YocoCheckoutSuccessUiState,
  type YocoOrderSnapshot,
} from '@/lib/checkout-yoco'

export interface CheckoutSuccessClientProps {
  highValueThreshold: number | null
  currency: string
  locale: string
}

function unwrapOrderPayload(raw: unknown): YocoOrderSnapshot | null {
  if (!raw || typeof raw !== 'object') return null
  const o = raw as Record<string, unknown>
  const inner = o.data && typeof o.data === 'object' ? (o.data as Record<string, unknown>) : o
  return {
    status: typeof inner.status === 'string' ? inner.status : undefined,
    payment_status:
      typeof inner.payment_status === 'string'
        ? inner.payment_status
        : typeof inner.paymentStatus === 'string'
          ? inner.paymentStatus
          : undefined,
  }
}

export function CheckoutSuccessClient({
  highValueThreshold,
  currency,
  locale,
}: CheckoutSuccessClientProps) {
  const searchParams = useSearchParams()
  const orderId = searchParams.get('orderId')
  const isHighValue = searchParams.get('highValue') === 'true'
  const { clearCart } = useCart()
  const [uiState, setUiState] = useState<YocoCheckoutSuccessUiState>(
    orderId?.trim() ? 'loading' : 'missing_order_id',
  )
  const syncStarted = useRef(false)

  const thresholdText =
    highValueThreshold != null && highValueThreshold > 0
      ? formatMoney(highValueThreshold, currency, locale)
      : null

  useEffect(() => {
    const orderNumber = orderId?.trim()
    if (!orderNumber) return
    if (syncStarted.current) return
    syncStarted.current = true

    let cancelled = false

    ;(async () => {
      try {
        const response = await ecommerceApi.orders.getByNumber(orderNumber, { sync_payment: true })
        if (cancelled) return
        const order = unwrapOrderPayload(response)
        const next = resolveYocoCheckoutSuccessUiState(orderNumber, order, false)
        setUiState(next)
        if (shouldClearCartAfterYocoReturn(order)) {
          await clearCart()
        }
      } catch {
        if (!cancelled) {
          setUiState(resolveYocoCheckoutSuccessUiState(orderNumber, null, true))
        }
      }
    })()

    return () => {
      cancelled = true
    }
  }, [orderId, clearCart])

  const heading = (() => {
    switch (uiState) {
      case 'paid':
        return 'Payment received — thank you!'
      case 'pending':
        return 'Payment pending'
      case 'cancelled_or_failed':
        return 'Payment was not completed'
      case 'missing_order_id':
        return 'Order reference missing'
      case 'fetch_error':
        return 'We could not verify your payment'
      default:
        return 'Checking your payment…'
    }
  })()

  const Icon =
    uiState === 'paid'
      ? CheckCircle
      : uiState === 'pending' || uiState === 'loading'
        ? Clock
        : uiState === 'cancelled_or_failed' || uiState === 'fetch_error' || uiState === 'missing_order_id'
          ? uiState === 'missing_order_id' || uiState === 'fetch_error'
            ? AlertCircle
            : XCircle
          : CheckCircle

  const iconWrapClass =
    uiState === 'paid'
      ? 'bg-green-100 text-green-600'
      : uiState === 'pending' || uiState === 'loading'
        ? 'bg-amber-100 text-amber-700'
        : 'bg-red-100 text-red-600'

  return (
    <div className="min-h-screen bg-vintage-background py-12 pb-28 sm:py-20 sm:pb-32">
      <div className="container-narrow px-4 max-w-lg mx-auto">
        <div className="card p-6 sm:p-10 md:p-12 text-center space-y-8">
          <div
            className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto ${iconWrapClass}`}
          >
            <Icon className="w-12 h-12" aria-hidden />
          </div>

          <div className="space-y-3">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold font-playfair text-text">{heading}</h1>
            {orderId ? (
              <p className="text-text-muted text-sm sm:text-base">
                Order number:{' '}
                <span className="font-mono font-bold text-text break-all">{orderId}</span>
              </p>
            ) : null}
          </div>

          {uiState === 'loading' ? (
            <p className="text-text-light text-sm">Confirming payment with Yoco…</p>
          ) : null}

          {uiState === 'paid' && !isHighValue ? (
            <p className="text-text-light max-w-md mx-auto text-sm sm:text-base">
              Thank you for your purchase. We are preparing your seed order for dispatch. A confirmation
              email will follow shortly.
            </p>
          ) : null}

          {uiState === 'pending' ? (
            <p className="text-text-light max-w-md mx-auto text-sm sm:text-base">
              Your payment is still processing. Refresh this page in a moment or contact us if it does not
              update.
            </p>
          ) : null}

          {uiState === 'cancelled_or_failed' ? (
            <p className="text-text-light max-w-md mx-auto text-sm sm:text-base">
              No payment was taken or the order was cancelled. You can return to checkout to try again.
            </p>
          ) : null}

          {uiState === 'missing_order_id' ? (
            <p className="text-text-light max-w-md mx-auto text-sm sm:text-base">
              We could not find which order to confirm. Use the link from your payment confirmation or
              contact us with your details.
            </p>
          ) : null}

          {uiState === 'fetch_error' ? (
            <p className="text-text-light max-w-md mx-auto text-sm sm:text-base">
              We could not load your order from the server. Check your connection and refresh once — we do
              not retry automatically.
            </p>
          ) : null}

          {isHighValue && uiState === 'paid' ? (
            <div className="bg-vintage-primary/5 border border-vintage-primary/10 rounded-2xl p-6 md:p-8 space-y-6 text-left">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 min-w-11 min-h-11 bg-white rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                  <Phone className="w-5 h-5 text-vintage-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-text">What happens next?</h3>
                  <p className="text-sm text-text-light leading-relaxed">
                    {thresholdText ? (
                      <>
                        Since your order is over {thresholdText}, we follow a personalized process. A
                        representative will contact you shortly via email or phone to finalize paperwork and
                        payment details.
                      </>
                    ) : (
                      <>
                        This order may require additional verification. A representative will contact you
                        shortly via email or phone to finalize next steps.
                      </>
                    )}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-11 h-11 min-w-11 min-h-11 bg-white rounded-xl flex items-center justify-center shadow-sm flex-shrink-0">
                  <FileText className="w-5 h-5 text-vintage-primary" />
                </div>
                <div>
                  <h3 className="font-bold text-text">No payment required yet</h3>
                  <p className="text-sm text-text-light leading-relaxed">
                    Your items have been reserved. No money will be deposited until the necessary paperwork
                    is completed and you&apos;ve spoken with our team.
                  </p>
                </div>
              </div>
            </div>
          ) : null}

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center pt-2">
            {uiState === 'cancelled_or_failed' ? (
              <Link
                href="/checkout"
                className="btn btn-primary min-h-11 px-8 py-3 flex items-center justify-center gap-2"
              >
                Return to checkout
              </Link>
            ) : null}
            <Link
              href="/products"
              className="btn btn-primary min-h-11 px-8 py-3 flex items-center justify-center gap-2"
            >
              <ShoppingBag className="w-5 h-5" />
              Continue Shopping
            </Link>
            <Link href="/" className="btn btn-secondary min-h-11 px-8 py-3 flex items-center justify-center">
              Return Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}