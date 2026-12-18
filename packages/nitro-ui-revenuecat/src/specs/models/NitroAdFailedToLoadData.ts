/** An ad that failed to load, as `AdFailedToLoadData`. */
export interface NitroAdFailedToLoadData {
  readonly mediatorName: string
  readonly adFormat: string
  readonly adUnitId: string
  readonly mediatorErrorCode?: number
  readonly placement?: string
  readonly captureMethod?: string
}
