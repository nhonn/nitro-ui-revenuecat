import type { NitroVerifiedReward } from './NitroVerifiedReward'

/** The outcome of verifying a rewarded ad, as `RewardVerificationResult`. */
export interface NitroRewardVerificationResult {
  readonly reward?: NitroVerifiedReward
  readonly moreRewards: NitroVerifiedReward[]
  readonly failed: boolean
}
