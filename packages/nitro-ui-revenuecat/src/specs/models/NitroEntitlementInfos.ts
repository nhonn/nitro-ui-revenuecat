import type { NitroEntitlementInfo } from './NitroEntitlementInfo'
import type { NitroVerificationResult } from './NitroVerificationResult'

/** The customer's entitlements, as `PurchasesEntitlementInfos`. */
export interface NitroEntitlementInfos {
  readonly all: Record<string, NitroEntitlementInfo>
  readonly active: Record<string, NitroEntitlementInfo>
  readonly verification: NitroVerificationResult
}
