import { REFUND_REQUEST_STATUS } from '@revenuecat/purchases-typescript-internal'
import type { NitroCustomerInfo } from './NitroCustomerInfo'
import type { NitroPurchasesError } from './NitroPurchasesError'
import type { NitroStoreTransaction } from './NitroStoreTransaction'

/** Receives a Customer Center's events, named after react-native-purchases-ui's callbacks. */
export interface NitroCustomerCenterListener {
  readonly onFeedbackSurveyCompleted?: (feedbackSurveyOptionId: string) => void
  readonly onShowingManageSubscriptions?: () => void
  readonly onRestoreCompleted?: (customerInfo: NitroCustomerInfo) => void
  readonly onRestoreFailed?: (error: NitroPurchasesError) => void
  readonly onRestoreStarted?: () => void
  readonly onRefundRequestStarted?: (productIdentifier: string) => void
  readonly onRefundRequestCompleted?: (
    productIdentifier: string,
    refundRequestStatus: REFUND_REQUEST_STATUS,
  ) => void
  readonly onManagementOptionSelected?: (option: string, url: string | undefined) => void
  readonly onCustomActionSelected?: (
    actionId: string,
    purchaseIdentifier: string | undefined,
  ) => void
  readonly onPromotionalOfferSucceeded?: (
    customerInfo: NitroCustomerInfo,
    transaction: NitroStoreTransaction,
    offerId: string,
  ) => void
  /** Embedded Customer Centers only. */
  readonly onDismiss?: () => void
}
