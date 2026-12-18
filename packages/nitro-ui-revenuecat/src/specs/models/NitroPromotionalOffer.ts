/** A signed App Store promotional offer, as `PurchasesPromotionalOffer`. */
export interface NitroPromotionalOffer {
  readonly identifier: string
  readonly keyIdentifier: string
  readonly nonce: string
  readonly signature: string
  readonly timestamp: number
}
