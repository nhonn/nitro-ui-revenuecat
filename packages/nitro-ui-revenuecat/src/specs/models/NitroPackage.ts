import type { NitroPackageType } from './NitroPackageType'
import type { NitroPresentedOfferingContext } from './NitroPresentedOfferingContext'
import type { NitroStoreProduct } from './NitroStoreProduct'

/** A package of an offering, as `PurchasesPackage`. */
export interface NitroPackage {
  readonly identifier: string
  readonly packageType: NitroPackageType
  readonly product: NitroStoreProduct
  readonly offeringIdentifier: string
  readonly presentedOfferingContext: NitroPresentedOfferingContext
  readonly webCheckoutUrl?: string
}
