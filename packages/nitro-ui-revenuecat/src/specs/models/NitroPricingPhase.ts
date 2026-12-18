import { RECURRENCE_MODE } from '@revenuecat/purchases-typescript-internal'
import type { NitroOfferPaymentMode } from './NitroOfferPaymentMode'
import type { NitroPeriod } from './NitroPeriod'
import type { NitroPrice } from './NitroPrice'

/** One Google Play pricing phase of a subscription option, as `PricingPhase`. */
export interface NitroPricingPhase {
  readonly billingPeriod: NitroPeriod
  readonly recurrenceMode?: RECURRENCE_MODE
  readonly billingCycleCount?: number
  readonly price: NitroPrice
  readonly offerPaymentMode?: NitroOfferPaymentMode
}
