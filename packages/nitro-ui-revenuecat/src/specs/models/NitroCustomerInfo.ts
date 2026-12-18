import type { NitroEntitlementInfos } from './NitroEntitlementInfos'
import type { NitroStoreTransaction } from './NitroStoreTransaction'
import type { NitroSubscriptionInfo } from './NitroSubscriptionInfo'

/** The customer's purchases and entitlements, as `CustomerInfo`. */
export interface NitroCustomerInfo {
  readonly entitlements: NitroEntitlementInfos
  readonly activeSubscriptions: string[]
  readonly allPurchasedProductIdentifiers: string[]
  readonly latestExpirationDate?: string
  readonly firstSeen: string
  readonly originalAppUserId: string
  readonly requestDate: string
  readonly allExpirationDates: Record<string, string | undefined>
  readonly allPurchaseDates: Record<string, string | undefined>
  readonly originalApplicationVersion?: string
  readonly originalPurchaseDate?: string
  readonly managementURL?: string
  readonly nonSubscriptionTransactions: NitroStoreTransaction[]
  readonly subscriptionsByProductIdentifier: Record<string, NitroSubscriptionInfo>
}
