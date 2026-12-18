/** An App Store promotional or win-back offer, as `PurchasesStoreProductDiscount`. */
export interface NitroStoreProductDiscount {
  readonly identifier: string
  readonly price: number
  readonly priceString: string
  readonly cycles: number
  readonly period: string
  readonly periodUnit: string
  readonly periodNumberOfUnits: number
}
