import type { NitroPeriodUnit } from './NitroPeriodUnit'

/** A Google Play billing period, as `Period`. */
export interface NitroPeriod {
  readonly unit: NitroPeriodUnit
  readonly value: number
  readonly iso8601: string
}
