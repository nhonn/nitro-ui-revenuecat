import type { NitroOwnershipType } from './NitroOwnershipType'
import type { NitroPeriodType } from './NitroPeriodType'
import type { NitroStore } from './NitroStore'

/** One subscription of the customer, as `PurchasesSubscriptionInfo`. */
export interface NitroSubscriptionInfo {
  readonly productIdentifier: string
  readonly purchaseDate: string
  readonly originalPurchaseDate?: string
  readonly expiresDate?: string
  readonly store: NitroStore
  readonly unsubscribeDetectedAt?: string
  readonly isSandbox: boolean
  readonly billingIssuesDetectedAt?: string
  readonly gracePeriodExpiresDate?: string
  readonly ownershipType: NitroOwnershipType
  readonly periodType: NitroPeriodType
  readonly refundedAt?: string
  readonly storeTransactionId?: string
  readonly isActive: boolean
  readonly willRenew: boolean
  readonly autoResumeDate?: string
  readonly displayName?: string
  readonly managementURL?: string
  readonly productPlanIdentifier?: string
}
