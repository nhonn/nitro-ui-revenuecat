import type { NitroBillingPlanType } from './NitroBillingPlanType'

/** A subscription's installment plan, as `InstallmentsInfo`. */
export interface NitroInstallmentsInfo {
  readonly commitmentPaymentsCount: number
  readonly renewalCommitmentPaymentsCount: number
  readonly commitmentInstallmentPeriod?: string
  readonly installmentBillingPrice?: number
  readonly installmentBillingPriceString?: string
  readonly commitmentTotalPeriod?: string
  readonly commitmentTotalPrice?: number
  readonly commitmentTotalPriceString?: string
  readonly billingPlanType?: NitroBillingPlanType
}
