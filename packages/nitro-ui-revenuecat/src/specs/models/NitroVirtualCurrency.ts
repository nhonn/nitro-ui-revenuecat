/** One virtual currency balance, as `PurchasesVirtualCurrency`. */
export interface NitroVirtualCurrency {
  readonly balance: number
  readonly name: string
  readonly code: string
  readonly serverDescription?: string
}
