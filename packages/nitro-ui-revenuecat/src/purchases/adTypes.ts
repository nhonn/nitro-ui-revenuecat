/** Mediation SDKs RevenueCat recognizes in ad events. Any other name is accepted as well. */
export const AdMediatorName = {
  adMob: 'AdMob',
  appLovin: 'AppLovin',
} as const
export type AdMediatorName = string

/** Ad formats RevenueCat recognizes in ad events. */
export const AdFormat = {
  other: 'other',
  banner: 'banner',
  interstitial: 'interstitial',
  rewarded: 'rewarded',
  rewardedInterstitial: 'rewarded_interstitial',
  nativeAd: 'native',
  appOpen: 'app_open',
} as const
export type AdFormat = string

/** How precise an ad revenue amount is. */
export const AdRevenuePrecision = {
  exact: 'exact',
  publisherDefined: 'publisher_defined',
  estimated: 'estimated',
  unknown: 'unknown',
} as const
export type AdRevenuePrecision = string

/** How an ad event was captured. */
export const AdCaptureMethod = {
  reactNativeAdMobAdapter: 'react_native_admob_adapter',
} as const
export type AdCaptureMethod = string

interface AdImpressionData {
  mediatorName: AdMediatorName
  adFormat: AdFormat
  adUnitId: string
  impressionId: string
  networkName?: string | null
  placement?: string | null
  captureMethod?: AdCaptureMethod | null
}

/** An ad was shown. */
export type AdDisplayedData = AdImpressionData
/** An ad was opened or clicked. */
export type AdOpenedData = AdImpressionData
/** An ad finished loading. */
export type AdLoadedData = AdImpressionData
/** A rewarded ad granted its reward, before server verification. */
export type AdRewardEarnedUnverifiedData = AdImpressionData
/** Identifies a rewarded ad impression for `Purchases.pollRewardVerification`. */
export type RewardedAdTrackingMetadata = AdImpressionData

/** An ad generated revenue. */
export interface AdRevenueData extends AdImpressionData {
  revenueMicros: number
  currency: string
  precision: AdRevenuePrecision
}

/** An ad failed to load. */
export interface AdFailedToLoadData {
  mediatorName: AdMediatorName
  adFormat: AdFormat
  adUnitId: string
  mediatorErrorCode?: number | null
  placement?: string | null
  captureMethod?: AdCaptureMethod | null
}

/** The prompt offering a rewarded ad was shown. */
export interface AdRewardPromptShownData {
  mediatorName: AdMediatorName
  adUnitId: string
  placement?: string | null
}

/** The user accepted the prompt offering a rewarded ad. */
export type AdRewardPromptAcceptedData = AdRewardPromptShownData

/** Pass `customData` to the ad network so RevenueCat can verify the reward server-side. */
export interface RewardVerificationToken {
  customData: string
  clientTransactionId: string
  appUserID: string
}

/** A virtual currency reward granted after verification. */
export interface VerifiedVirtualCurrencyReward {
  type: 'virtual_currency'
  code: string
  amount: number
}

/** An entitlement reward granted after verification. */
export interface VerifiedEntitlementReward {
  type: 'entitlement'
  identifier: string
  expiresAt: string
  expiresAtMillis: number
}

/** Verification succeeded without a reward. */
export interface VerifiedNoReward {
  type: 'no_reward'
}

/** A reward this SDK version does not know. */
export interface VerifiedUnsupportedReward {
  type: 'unsupported_reward'
}

/** A reward granted after server verification. */
export type VerifiedReward =
  | VerifiedVirtualCurrencyReward
  | VerifiedEntitlementReward
  | VerifiedNoReward
  | VerifiedUnsupportedReward

/** The result of `Purchases.pollRewardVerification`. */
export interface RewardVerificationResult {
  reward?: VerifiedReward
  moreRewards: VerifiedReward[]
  failed: boolean
}
