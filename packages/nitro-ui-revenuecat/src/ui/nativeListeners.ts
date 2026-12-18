import { NativePurchasesUI } from '../specs/NativePurchasesUI.nitro'
import type { NitroCustomerCenterListener } from '../specs/models/NitroCustomerCenterListener'
import type { NitroPaywallListener } from '../specs/models/NitroPaywallListener'
import {
  toCustomerInfo,
  toPackage,
  toPaywallInteractionEvent,
  toStoreTransaction,
} from '../purchases/models'
import { toPurchasesError } from '../purchases/purchasesError'
import type { CustomerCenterCallbacks, PaywallCallbacks } from './types'

/**
 * The native listener for a paywall's purchase and restore callbacks. `callbacks` is read when each event arrives, so it can be a getter
 * for the latest props. With `onlyGiven`, the listener only has the events whose callback is set when it is created,
 * which tells native code which events to report.
 */
export function createPaywallListener(
  callbacks: () => PaywallCallbacks,
  onlyGiven = false,
): NitroPaywallListener {
  const given = callbacks()
  const has = (name: keyof PaywallCallbacks) => !onlyGiven || typeof given[name] === 'function'
  return {
    onPurchaseStarted: has('onPurchaseStarted')
      ? (packageBeingPurchased) =>
          callbacks().onPurchaseStarted?.({
            packageBeingPurchased: toPackage(packageBeingPurchased),
          })
      : undefined,
    onPurchaseCompleted: has('onPurchaseCompleted')
      ? (customerInfo, storeTransaction) =>
          callbacks().onPurchaseCompleted?.({
            customerInfo: toCustomerInfo(customerInfo),
            storeTransaction: toStoreTransaction(storeTransaction),
          })
      : undefined,
    onPurchaseError: has('onPurchaseError')
      ? (error) => callbacks().onPurchaseError?.({ error: toPurchasesError(error) })
      : undefined,
    onPurchaseCancelled: has('onPurchaseCancelled')
      ? () => callbacks().onPurchaseCancelled?.()
      : undefined,
    onRestoreStarted: has('onRestoreStarted') ? () => callbacks().onRestoreStarted?.() : undefined,
    onRestoreCompleted: has('onRestoreCompleted')
      ? (customerInfo) =>
          callbacks().onRestoreCompleted?.({ customerInfo: toCustomerInfo(customerInfo) })
      : undefined,
    onRestoreError: has('onRestoreError')
      ? (error) => callbacks().onRestoreError?.({ error: toPurchasesError(error) })
      : undefined,
    onPurchasePackageInitiated: has('onPurchasePackageInitiated')
      ? (packageBeingPurchased, requestId) => {
          const resume = (shouldProceed: boolean) =>
            NativePurchasesUI.resumePurchasePackageInitiated(requestId, shouldProceed)
          const onPurchasePackageInitiated = callbacks().onPurchasePackageInitiated
          if (onPurchasePackageInitiated) {
            onPurchasePackageInitiated({
              packageBeingPurchased: toPackage(packageBeingPurchased),
              resume,
            })
          } else {
            resume(true)
          }
        }
      : undefined,
    onWebCheckoutOpened: has('onWebCheckoutOpened')
      ? () => callbacks().onWebCheckoutOpened?.()
      : undefined,
    onUrlOpened: has('onUrlOpened') ? (url) => callbacks().onUrlOpened?.(url) : undefined,
    onInteraction: has('onInteraction')
      ? (interaction) => callbacks().onInteraction?.(toPaywallInteractionEvent(interaction))
      : undefined,
  }
}

/** The native listener for a Customer Center's callbacks. `callbacks` is read when each event arrives. */
export function createCustomerCenterListener(
  callbacks: () => CustomerCenterCallbacks,
): NitroCustomerCenterListener {
  return {
    onFeedbackSurveyCompleted: (feedbackSurveyOptionId) =>
      callbacks().onFeedbackSurveyCompleted?.({ feedbackSurveyOptionId }),
    onShowingManageSubscriptions: () => callbacks().onShowingManageSubscriptions?.(),
    onRestoreCompleted: (customerInfo) =>
      callbacks().onRestoreCompleted?.({ customerInfo: toCustomerInfo(customerInfo) }),
    onRestoreFailed: (error) => callbacks().onRestoreFailed?.({ error: toPurchasesError(error) }),
    onRestoreStarted: () => callbacks().onRestoreStarted?.(),
    onRefundRequestStarted: (productIdentifier) =>
      callbacks().onRefundRequestStarted?.({ productIdentifier }),
    onRefundRequestCompleted: (productIdentifier, refundRequestStatus) =>
      callbacks().onRefundRequestCompleted?.({ productIdentifier, refundRequestStatus }),
    onManagementOptionSelected: (option, url) =>
      callbacks().onManagementOptionSelected?.(
        option === 'custom_url' ? { option, url: url ?? '' } : { option, url: null },
      ),
    onCustomActionSelected: (actionId, purchaseIdentifier) =>
      callbacks().onCustomActionSelected?.({
        actionId,
        purchaseIdentifier: purchaseIdentifier ?? null,
      }),
    onPromotionalOfferSucceeded: (customerInfo, transaction, offerId) =>
      callbacks().onPromotionalOfferSucceeded?.({
        customerInfo: toCustomerInfo(customerInfo),
        transaction: toStoreTransaction(transaction),
        offerId,
      }),
  }
}
