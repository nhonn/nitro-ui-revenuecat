/** A store transaction, as `PurchasesStoreTransaction`. */
export interface NitroStoreTransaction {
  readonly transactionIdentifier: string
  readonly productIdentifier: string
  readonly purchaseDate: string
  readonly purchaseToken?: string
  readonly originalJson?: string
  readonly signature?: string
}
