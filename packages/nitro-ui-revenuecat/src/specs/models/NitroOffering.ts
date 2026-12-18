import type { AnyJSON } from 'nitro-core'
import type { NitroPackage } from './NitroPackage'

/** An offering, as `PurchasesOffering`. */
export interface NitroOffering {
  readonly identifier: string
  readonly serverDescription: string
  /** The offering's metadata from the RevenueCat dashboard, which has no fixed shape. */
  readonly metadata: Record<string, AnyJSON>
  readonly availablePackages: NitroPackage[]
  readonly lifetime?: NitroPackage
  readonly annual?: NitroPackage
  readonly sixMonth?: NitroPackage
  readonly threeMonth?: NitroPackage
  readonly twoMonth?: NitroPackage
  readonly monthly?: NitroPackage
  readonly weekly?: NitroPackage
  readonly webCheckoutUrl?: string
}
