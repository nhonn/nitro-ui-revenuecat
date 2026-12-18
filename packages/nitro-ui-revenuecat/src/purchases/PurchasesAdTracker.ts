import { NativePurchases } from '../specs/NativePurchases.nitro'
import type { AdEvent } from '../specs/AdEvent'
import type {
  AdDisplayedData,
  AdFailedToLoadData,
  AdLoadedData,
  AdOpenedData,
  AdRevenueData,
  AdRewardEarnedUnverifiedData,
  AdRewardPromptAcceptedData,
  AdRewardPromptShownData,
} from './adTypes'
import { toJSON } from './nativeResult'
import { throwIfNotConfigured } from './platformGuards'

function track(event: AdEvent, data: object): void {
  throwIfNotConfigured()
  NativePurchases.trackAdEvent(event, toJSON(data))
}

/** Reports ad events to RevenueCat. Get it from `Purchases.adTracker`. */
export class PurchasesAdTracker {
  /** Whether new ad events are recorded. */
  async isEnabled(): Promise<boolean> {
    throwIfNotConfigured()
    return NativePurchases.isAdTrackingEnabled()
  }

  /** Starts or stops recording new ad events. */
  async setEnabled(enabled: boolean): Promise<void> {
    throwIfNotConfigured()
    NativePurchases.setAdTrackingEnabled(enabled)
  }

  async trackAdDisplayed(data: AdDisplayedData): Promise<void> {
    track('adDisplayed', data)
  }

  async trackAdOpened(data: AdOpenedData): Promise<void> {
    track('adOpened', data)
  }

  async trackAdLoaded(data: AdLoadedData): Promise<void> {
    track('adLoaded', data)
  }

  async trackAdRevenue(data: AdRevenueData): Promise<void> {
    track('adRevenue', data)
  }

  async trackAdFailedToLoad(data: AdFailedToLoadData): Promise<void> {
    track('adFailedToLoad', data)
  }

  async trackAdRewardEarnedUnverified(data: AdRewardEarnedUnverifiedData): Promise<void> {
    track('adRewardEarnedUnverified', data)
  }

  async trackRewardedAdPromptShown(data: AdRewardPromptShownData): Promise<void> {
    track('rewardedAdPromptShown', data)
  }

  async trackRewardedAdPromptAccepted(data: AdRewardPromptAcceptedData): Promise<void> {
    track('rewardedAdPromptAccepted', data)
  }
}
