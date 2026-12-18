import type { NitroAdRewardType } from './NitroAdRewardType'

/**
 * A reward an ad unit is configured with. `code` and `amount` are set for `virtual_currency`, `identifier` and
 * `durationSeconds` for `entitlement`.
 */
export interface NitroAdReward {
  readonly type: NitroAdRewardType
  readonly code?: string
  readonly amount?: number
  readonly identifier?: string
  readonly durationSeconds?: number
}
