import type { NitroTargetingContext } from './NitroTargetingContext'

/** Where an offering was presented, as `PresentedOfferingContext`. */
export interface NitroPresentedOfferingContext {
  readonly offeringIdentifier: string
  readonly placementIdentifier?: string
  readonly targetingContext?: NitroTargetingContext
}
