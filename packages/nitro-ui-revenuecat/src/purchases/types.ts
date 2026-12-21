import type {
  CustomerInfo,
  PurchasesConfiguration as BasePurchasesConfiguration,
  PurchasesOffering,
} from '@revenuecat/purchases-typescript-internal'

/**
 * Options for `Purchases.configure`. `store` selects a store other than the platform default: Amazon on Android
 * also works with the deprecated `useAmazon` flag, and `GALAXY` needs purchases-hybrid-common's Galaxy Store module.
 */
export interface PurchasesConfiguration extends Omit<BasePurchasesConfiguration, 'apiKey'> {
  /**
   * The public SDK key. Defaults to `NITRO_PUBLIC_REVENUECAT_IOS_API_KEY` or `NITRO_PUBLIC_REVENUECAT_ANDROID_API_KEY`
   * for the current platform, from the app's `.env` files.
   */
  apiKey?: string
  store?: 'PLAY_STORE' | 'AMAZON' | 'GALAXY'
  /** The Galaxy Store billing mode, read only when `store` is `GALAXY`. */
  galaxyBillingMode?: string
}

/** The result of `Purchases.syncPurchasesForResult`. */
export interface SyncPurchasesResult {
  customerInfo: CustomerInfo
}

/** An event the SDK tracked, such as a paywall impression. Its fields are not a stable API. */
export interface TrackedEvent {
  eventDictionary: Record<string, unknown>
}

/** Receives every {@link TrackedEvent}. */
export type TrackedEventListener = (event: TrackedEvent) => void

/** An internal debug event, reported on Android only. Its fields are not a stable API. */
export interface DebugEvent {
  eventDictionary: Record<string, unknown>
}

/** Receives every {@link DebugEvent}. */
export type DebugEventListener = (event: DebugEvent) => void

/** Options for `Purchases.trackCustomPaywallImpression`. */
export interface TrackCustomPaywallImpressionOptions {
  /** An identifier for your custom paywall. */
  paywallId?: string | null
  /** The offering the paywall shows. Takes precedence over `offeringId`. */
  offering?: PurchasesOffering | null
  /** The identifier of the offering the paywall shows, when you don't have the offering itself. */
  offeringId?: string | null
}

/** An Amazon purchase made outside RevenueCat, for `Purchases.syncAmazonPurchase`. */
export interface SyncAmazonPurchaseOptions {
  productID: string
  receiptID: string
  amazonUserID: string
  isoCurrencyCode?: string | null
  price?: number | null
  /** When the purchase was made, in milliseconds since 1970. */
  purchaseTime: number
}

/** Spends virtual currency balances: each key is a currency code and each value the amount to spend. */
export interface SpendVirtualCurrenciesOptions {
  amounts: Record<string, number>
  /** An idempotency reference for the spend. */
  reference?: string | null
}
