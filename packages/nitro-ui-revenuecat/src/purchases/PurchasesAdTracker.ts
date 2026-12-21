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
import { promised } from './promised'
import { throwIfNotConfigured } from './platformGuards'

/** Reports ad events to RevenueCat. Get it from `Purchases.adTracker`. */
export class PurchasesAdTracker {
  /** Whether new ad events are recorded. */
  isEnabled(): Promise<boolean> {
    return promised(() => {
      throwIfNotConfigured()
      return NativePurchases.isAdTrackingEnabled()
    })
  }

  /** Starts or stops recording new ad events. */
  setEnabled(enabled: boolean): Promise<void> {
    return promised(() => {
      throwIfNotConfigured()
      NativePurchases.setAdTrackingEnabled(enabled)
    })
  }

  trackAdDisplayed(data: AdDisplayedData): Promise<void> {
    return promised(() => {
      throwIfNotConfigured()
      NativePurchases.trackAdDisplayed(toNitroAdImpressionData(data))
    })
  }

  trackAdOpened(data: AdOpenedData): Promise<void> {
    return promised(() => {
      throwIfNotConfigured()
      NativePurchases.trackAdOpened(toNitroAdImpressionData(data))
    })
  }

  trackAdLoaded(data: AdLoadedData): Promise<void> {
    return promised(() => {
      throwIfNotConfigured()
      NativePurchases.trackAdLoaded(toNitroAdImpressionData(data))
    })
  }

  trackAdRevenue(data: AdRevenueData): Promise<void> {
    return promised(() => {
      throwIfNotConfigured()
      NativePurchases.trackAdRevenue(toNitroAdRevenueData(data))
    })
  }

  trackAdFailedToLoad(data: AdFailedToLoadData): Promise<void> {
    return promised(() => {
      throwIfNotConfigured()
      NativePurchases.trackAdFailedToLoad(toNitroAdFailedToLoadData(data))
    })
  }

  trackAdRewardEarnedUnverified(data: AdRewardEarnedUnverifiedData): Promise<void> {
    return promised(() => {
      throwIfNotConfigured()
      NativePurchases.trackAdRewardEarnedUnverified(toNitroAdImpressionData(data))
    })
  }

  trackRewardedAdPromptShown(data: AdRewardPromptShownData): Promise<void> {
    return promised(() => {
      throwIfNotConfigured()
      NativePurchases.trackRewardedAdPromptShown(toNitroAdRewardPromptData(data))
    })
  }

  trackRewardedAdPromptAccepted(data: AdRewardPromptAcceptedData): Promise<void> {
    return promised(() => {
      throwIfNotConfigured()
      NativePurchases.trackRewardedAdPromptAccepted(toNitroAdRewardPromptData(data))
    })
  }
}
