import type { NitroOffering } from './NitroOffering'

/** All offerings, as `PurchasesOfferings`. */
export interface NitroOfferings {
  readonly all: Record<string, NitroOffering>
  readonly current?: NitroOffering
}
