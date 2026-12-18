import { INTRO_ELIGIBILITY_STATUS } from '@revenuecat/purchases-typescript-internal'

/** Whether the user can get a product's introductory price, as `IntroEligibility`. */
export interface NitroIntroEligibility {
  readonly status: INTRO_ELIGIBILITY_STATUS
  readonly description: string
}
