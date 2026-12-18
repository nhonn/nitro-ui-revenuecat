import type { NitroVirtualCurrency } from './NitroVirtualCurrency'

/** The customer's virtual currency balances, as `PurchasesVirtualCurrencies`. */
export interface NitroVirtualCurrencies {
  readonly all: Record<string, NitroVirtualCurrency>
}
