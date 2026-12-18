import type { NitroEntitlementInfo } from './NitroEntitlementInfo'

/** An entitlement a checkpoint flow granted, as `ObtainedEntitlement`. */
export interface NitroObtainedEntitlement {
  readonly entitlementInfo: NitroEntitlementInfo
}
