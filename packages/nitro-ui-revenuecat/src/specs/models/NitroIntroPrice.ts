/** A product's introductory price, as `PurchasesIntroPrice`. */
export interface NitroIntroPrice {
  readonly price: number
  readonly priceString: string
  readonly cycles: number
  readonly period: string
  readonly periodUnit: string
  readonly periodNumberOfUnits: number
}
