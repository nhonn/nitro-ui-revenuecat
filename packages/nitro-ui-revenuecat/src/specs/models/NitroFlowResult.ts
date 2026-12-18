import type { NitroObtainedEntitlement } from './NitroObtainedEntitlement'
import type { NitroObtainedProduct } from './NitroObtainedProduct'

/** What a checkpoint flow granted, as `FlowResult`. */
export interface NitroFlowResult {
  readonly obtainedEntitlements: NitroObtainedEntitlement[]
  readonly obtainedProducts: NitroObtainedProduct[]
}
