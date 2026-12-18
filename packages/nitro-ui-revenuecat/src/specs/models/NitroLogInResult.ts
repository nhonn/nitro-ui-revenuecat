import type { NitroCustomerInfo } from './NitroCustomerInfo'

/** The outcome of logging in, as `LogInResult`. */
export interface NitroLogInResult {
  readonly customerInfo: NitroCustomerInfo
  readonly created: boolean
}
