import type { NitroPresentedOfferingContext } from './NitroPresentedOfferingContext'

/** An impression of the app's own paywall, as `TrackCustomPaywallImpressionOptions` resolves it. */
export interface NitroCustomPaywallImpression {
  readonly paywallId?: string
  readonly offeringId?: string
  readonly presentedOfferingContext?: NitroPresentedOfferingContext
}
