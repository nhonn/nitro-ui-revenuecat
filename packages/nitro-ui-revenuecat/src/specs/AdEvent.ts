import type { NativePurchases } from './NativePurchases.nitro'

/**
 * An ad lifecycle event reported through {@linkcode NativePurchases.trackAdEvent}.
 *
 * Each value maps to the purchases-hybrid-common function of the same name, such as `adDisplayed` to `trackAdDisplayed`.
 */
export type AdEvent =
  | 'adDisplayed'
  | 'adOpened'
  | 'adLoaded'
  | 'adRevenue'
  | 'adFailedToLoad'
  | 'adRewardEarnedUnverified'
  | 'rewardedAdPromptShown'
  | 'rewardedAdPromptAccepted'
