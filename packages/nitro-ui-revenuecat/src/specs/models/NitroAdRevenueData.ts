/** Revenue from an ad impression, as `AdRevenueData`. */
export interface NitroAdRevenueData {
  readonly mediatorName: string
  readonly adFormat: string
  readonly adUnitId: string
  readonly impressionId: string
  readonly networkName?: string
  readonly placement?: string
  readonly captureMethod?: string
  readonly revenueMicros: number
  readonly currency: string
  readonly precision: string
}
