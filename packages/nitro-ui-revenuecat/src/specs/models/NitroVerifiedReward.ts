import type { NitroVerifiedRewardType } from './NitroVerifiedRewardType'

/**
 * A reward a verified rewarded ad granted. `code` and `amount` are set for `virtual_currency`, `identifier`,
 * `expiresAt` and `expiresAtMillis` for `entitlement`.
 */
export interface NitroVerifiedReward {
  readonly type: NitroVerifiedRewardType
  readonly code?: string
  readonly amount?: number
  readonly identifier?: string
  readonly expiresAt?: string
  readonly expiresAtMillis?: number
}
