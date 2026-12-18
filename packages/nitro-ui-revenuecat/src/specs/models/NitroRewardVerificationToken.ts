/** The token to pass to an ad network for server-side reward verification, as `RewardVerificationToken`. */
export interface NitroRewardVerificationToken {
  readonly customData: string
  readonly clientTransactionId: string
  readonly appUserID: string
}
