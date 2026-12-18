/** An Amazon purchase made outside RevenueCat, as `SyncAmazonPurchaseOptions`. */
export interface NitroSyncAmazonPurchaseOptions {
  readonly productID: string
  readonly receiptID: string
  readonly amazonUserID: string
  readonly isoCurrencyCode?: string
  readonly price?: number
  readonly purchaseTime: number
}
