import type { NitroAdReward } from './NitroAdReward'

/** The rewards an ad unit is configured with, as `ConfiguredAdRewards`. */
export interface NitroConfiguredAdRewards {
  readonly reward?: NitroAdReward
  readonly moreRewards: NitroAdReward[]
}
