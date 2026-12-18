/** A rewarded ad prompt, as `AdRewardPromptShownData` and `AdRewardPromptAcceptedData`. */
export interface NitroAdRewardPromptData {
  readonly mediatorName: string
  readonly adUnitId: string
  readonly placement?: string
}
