/** An ad impression, as `AdDisplayedData` and the other impression events and `RewardedAdTrackingMetadata`. */
export interface NitroAdImpressionData {
  readonly mediatorName: string
  readonly adFormat: string
  readonly adUnitId: string
  readonly impressionId: string
  readonly networkName?: string
  readonly placement?: string
  readonly captureMethod?: string
}
