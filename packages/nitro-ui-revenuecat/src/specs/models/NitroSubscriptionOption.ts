import type { NitroInstallmentsInfo } from './NitroInstallmentsInfo'
import type { NitroPeriod } from './NitroPeriod'
import type { NitroPresentedOfferingContext } from './NitroPresentedOfferingContext'
import type { NitroPricingPhase } from './NitroPricingPhase'

/** A Google Play base plan or offer, as `SubscriptionOption`. */
export interface NitroSubscriptionOption {
  readonly id: string
  readonly storeProductId: string
  readonly productId: string
  readonly pricingPhases: NitroPricingPhase[]
  readonly tags: string[]
  readonly isBasePlan: boolean
  readonly billingPeriod?: NitroPeriod
  readonly isPrepaid: boolean
  readonly fullPricePhase?: NitroPricingPhase
  readonly freePhase?: NitroPricingPhase
  readonly introPhase?: NitroPricingPhase
  readonly presentedOfferingIdentifier?: string
  readonly presentedOfferingContext?: NitroPresentedOfferingContext
  readonly installmentsInfo?: NitroInstallmentsInfo
}
