import type { NitroCustomerInfo } from './NitroCustomerInfo'
import type { NitroStoreTransaction } from './NitroStoreTransaction'

/** The outcome of a purchase, as `MakePurchaseResult`. */
export interface NitroMakePurchaseResult {
  readonly productIdentifier: string
  readonly customerInfo: NitroCustomerInfo
  readonly transaction: NitroStoreTransaction
}
