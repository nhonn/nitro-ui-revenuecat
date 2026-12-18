import type { NitroOwnershipType } from './NitroOwnershipType'
import type { NitroPeriodType } from './NitroPeriodType'
import type { NitroStore } from './NitroStore'
import type { NitroVerificationResult } from './NitroVerificationResult'

/** One entitlement of the customer, as `PurchasesEntitlementInfo`. */
export interface NitroEntitlementInfo {
  readonly identifier: string
  readonly isActive: boolean
  readonly willRenew: boolean
  readonly periodType: NitroPeriodType
  readonly latestPurchaseDate: string
  readonly latestPurchaseDateMillis: number
  readonly originalPurchaseDate: string
  readonly originalPurchaseDateMillis: number
  readonly expirationDate?: string
  readonly expirationDateMillis?: number
  readonly store: NitroStore
  readonly productIdentifier: string
  readonly productPlanIdentifier?: string
  readonly isSandbox: boolean
  readonly unsubscribeDetectedAt?: string
  readonly unsubscribeDetectedAtMillis?: number
  readonly billingIssueDetectedAt?: string
  readonly billingIssueDetectedAtMillis?: number
  readonly ownershipType: NitroOwnershipType
  readonly verification: NitroVerificationResult
}
