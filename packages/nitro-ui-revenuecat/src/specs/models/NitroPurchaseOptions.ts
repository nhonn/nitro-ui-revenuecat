import type { NitroPresentedOfferingContext } from './NitroPresentedOfferingContext'
import type { NitroProductQueryType } from './NitroProductQueryType'
import type { NitroStoreReplacementMode } from './NitroStoreReplacementMode'

/**
 * What to purchase: a `packageIdentifier`, or a `productIdentifier` with an optional Google Play `optionIdentifier`,
 * plus the offers and product change to apply.
 */
export interface NitroPurchaseOptions {
  readonly productIdentifier?: string
  readonly packageIdentifier?: string
  readonly optionIdentifier?: string
  readonly type?: NitroProductQueryType
  readonly presentedOfferingContext?: NitroPresentedOfferingContext
  /** iOS only. The timestamp of a signed promotional offer. */
  readonly signedDiscountTimestamp?: string
  /** iOS only. */
  readonly winBackOfferID?: string
  /** Android only. The product the purchase replaces. */
  readonly googleOldProductId?: string
  /** Android only. */
  readonly storeReplacementMode?: NitroStoreReplacementMode
  /** Android only. */
  readonly googleIsPersonalizedPrice?: boolean
}
