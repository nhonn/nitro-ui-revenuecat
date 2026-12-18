import { NativePurchases } from '../specs/NativePurchases.nitro'
import {
  toNitroAdFailedToLoadData,
  toNitroAdImpressionData,
  toNitroAdRevenueData,
  toNitroAdRewardPromptData,
} from './adData'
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
import { throwIfNotConfigured } from './platformGuards'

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
    throwIfNotConfigured()
    NativePurchases.trackAdDisplayed(toNitroAdImpressionData(data))
  }

  async trackAdOpened(data: AdOpenedData): Promise<void> {
    throwIfNotConfigured()
    NativePurchases.trackAdOpened(toNitroAdImpressionData(data))
  }

  async trackAdLoaded(data: AdLoadedData): Promise<void> {
    throwIfNotConfigured()
    NativePurchases.trackAdLoaded(toNitroAdImpressionData(data))
  }

  async trackAdRevenue(data: AdRevenueData): Promise<void> {
    throwIfNotConfigured()
    NativePurchases.trackAdRevenue(toNitroAdRevenueData(data))
  }

  async trackAdFailedToLoad(data: AdFailedToLoadData): Promise<void> {
    throwIfNotConfigured()
    NativePurchases.trackAdFailedToLoad(toNitroAdFailedToLoadData(data))
  }

  async trackAdRewardEarnedUnverified(data: AdRewardEarnedUnverifiedData): Promise<void> {
    throwIfNotConfigured()
    NativePurchases.trackAdRewardEarnedUnverified(toNitroAdImpressionData(data))
  }

  async trackRewardedAdPromptShown(data: AdRewardPromptShownData): Promise<void> {
    throwIfNotConfigured()
    NativePurchases.trackRewardedAdPromptShown(toNitroAdRewardPromptData(data))
  }

  async trackRewardedAdPromptAccepted(data: AdRewardPromptAcceptedData): Promise<void> {
    throwIfNotConfigured()
    NativePurchases.trackRewardedAdPromptAccepted(toNitroAdRewardPromptData(data))
  }
}
