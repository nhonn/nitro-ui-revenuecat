import type { CustomerInfo } from '@revenuecat/purchases-typescript-internal'
import type { AnyJSON } from 'nitro-core'
import { NativePurchasesUI } from '../specs/NativePurchasesUI.nitro'
import { toPurchasesError } from '../purchases/nativeResult'
import type {
  CustomerCenterCallbacks,
  CustomerCenterManagementOptionEvent,
  PaywallCallbacks,
} from './types'

type NativeEvent = { type: string } & Record<string, unknown>

/** Calls the paywall callback for a native `{ type, ...body }` event. Returns whether it knew the event. */
export function dispatchPaywallEvent(event: AnyJSON, callbacks: PaywallCallbacks): boolean {
  const { type, ...body } = event as NativeEvent
  switch (type) {
    case 'onPurchaseStarted':
      callbacks.onPurchaseStarted?.(
        body as Parameters<NonNullable<PaywallCallbacks['onPurchaseStarted']>>[0],
      )
      return true
    case 'onPurchaseCompleted':
      callbacks.onPurchaseCompleted?.(
        body as Parameters<NonNullable<PaywallCallbacks['onPurchaseCompleted']>>[0],
      )
      return true
    case 'onPurchaseError':
      callbacks.onPurchaseError?.({ error: toPurchasesError(body.error) })
      return true
    case 'onPurchaseCancelled':
      callbacks.onPurchaseCancelled?.()
      return true
    case 'onRestoreStarted':
      callbacks.onRestoreStarted?.()
      return true
    case 'onRestoreCompleted':
      callbacks.onRestoreCompleted?.({ customerInfo: body.customerInfo as CustomerInfo })
      return true
    case 'onRestoreError':
      callbacks.onRestoreError?.({ error: toPurchasesError(body.error) })
      return true
    case 'onPurchasePackageInitiated': {
      const requestId = body.requestId as string
      const resume = (shouldProceed: boolean) =>
        NativePurchasesUI.resumePurchasePackageInitiated(requestId, shouldProceed)
      if (callbacks.onPurchasePackageInitiated) {
        callbacks.onPurchasePackageInitiated({
          packageBeingPurchased: body.packageBeingPurchased as Parameters<
            NonNullable<PaywallCallbacks['onPurchasePackageInitiated']>
          >[0]['packageBeingPurchased'],
          resume,
        })
      } else {
        resume(true)
      }
      return true
    }
    case 'onWebCheckoutOpened':
      callbacks.onWebCheckoutOpened?.()
      return true
    case 'onUrlOpened':
      callbacks.onUrlOpened?.(body.url as string)
      return true
    case 'onInteraction':
      callbacks.onInteraction?.(
        body.interaction as Parameters<NonNullable<PaywallCallbacks['onInteraction']>>[0],
      )
      return true
    default:
      return false
  }
}

/** Calls the Customer Center callback for a native `{ type, ...body }` event. Returns whether it knew the event. */
export function dispatchCustomerCenterEvent(
  event: AnyJSON,
  callbacks: CustomerCenterCallbacks,
): boolean {
  const { type, ...body } = event as NativeEvent
  switch (type) {
    case 'onFeedbackSurveyCompleted':
      callbacks.onFeedbackSurveyCompleted?.({
        feedbackSurveyOptionId: body.feedbackSurveyOptionId as string,
      })
      return true
    case 'onShowingManageSubscriptions':
      callbacks.onShowingManageSubscriptions?.()
      return true
    case 'onRestoreCompleted':
      callbacks.onRestoreCompleted?.({ customerInfo: body.customerInfo as CustomerInfo })
      return true
    case 'onRestoreFailed':
      callbacks.onRestoreFailed?.({ error: toPurchasesError(body.error) })
      return true
    case 'onRestoreStarted':
      callbacks.onRestoreStarted?.()
      return true
    case 'onRefundRequestStarted':
      callbacks.onRefundRequestStarted?.(body as { productIdentifier: string })
      return true
    case 'onRefundRequestCompleted':
      callbacks.onRefundRequestCompleted?.(
        body as Parameters<NonNullable<CustomerCenterCallbacks['onRefundRequestCompleted']>>[0],
      )
      return true
    case 'onManagementOptionSelected':
      callbacks.onManagementOptionSelected?.(body as CustomerCenterManagementOptionEvent)
      return true
    case 'onCustomActionSelected':
      callbacks.onCustomActionSelected?.(
        body as { actionId: string; purchaseIdentifier: string | null },
      )
      return true
    case 'onPromotionalOfferSucceeded':
      callbacks.onPromotionalOfferSucceeded?.(
        body as Parameters<NonNullable<CustomerCenterCallbacks['onPromotionalOfferSucceeded']>>[0],
      )
      return true
    default:
      return false
  }
}
