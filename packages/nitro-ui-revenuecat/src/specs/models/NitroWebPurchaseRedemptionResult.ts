import type { NitroCustomerInfo } from './NitroCustomerInfo'
import type { NitroPurchasesError } from './NitroPurchasesError'
import type { NitroWebPurchaseRedemptionResultType } from './NitroWebPurchaseRedemptionResultType'

/**
 * The outcome of redeeming a web purchase. `customerInfo` is set for `SUCCESS`, `error` for `ERROR` and
 * `obfuscatedEmail` for `EXPIRED`.
 */
export interface NitroWebPurchaseRedemptionResult {
  /** The redemption's outcome, sent as `result`. A field named `result` would clash with Nitro's generated C++. */
  readonly outcome: NitroWebPurchaseRedemptionResultType
  readonly customerInfo?: NitroCustomerInfo
  readonly error?: NitroPurchasesError
  readonly obfuscatedEmail?: string
}
