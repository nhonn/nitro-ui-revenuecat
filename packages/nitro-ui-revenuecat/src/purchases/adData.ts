import type { NitroAdFailedToLoadData } from '../specs/models/NitroAdFailedToLoadData'
import type { NitroAdImpressionData } from '../specs/models/NitroAdImpressionData'
import type { NitroAdRevenueData } from '../specs/models/NitroAdRevenueData'
import type { NitroAdRewardPromptData } from '../specs/models/NitroAdRewardPromptData'
import type {
  AdDisplayedData,
  AdFailedToLoadData,
  AdRevenueData,
  AdRewardPromptShownData,
} from './adTypes'

/** An ad impression, or `RewardedAdTrackingMetadata`, as its Nitro model. */
export function toNitroAdImpressionData(data: AdDisplayedData): NitroAdImpressionData {
  return {
    mediatorName: data.mediatorName,
    adFormat: data.adFormat,
    adUnitId: data.adUnitId,
    impressionId: data.impressionId,
    networkName: data.networkName ?? undefined,
    placement: data.placement ?? undefined,
    captureMethod: data.captureMethod ?? undefined,
  }
}

export function toNitroAdRevenueData(data: AdRevenueData): NitroAdRevenueData {
  return {
    ...toNitroAdImpressionData(data),
    revenueMicros: data.revenueMicros,
    currency: data.currency,
    precision: data.precision,
  }
}

export function toNitroAdFailedToLoadData(data: AdFailedToLoadData): NitroAdFailedToLoadData {
  return {
    mediatorName: data.mediatorName,
    adFormat: data.adFormat,
    adUnitId: data.adUnitId,
    mediatorErrorCode: data.mediatorErrorCode ?? undefined,
    placement: data.placement ?? undefined,
    captureMethod: data.captureMethod ?? undefined,
  }
}

export function toNitroAdRewardPromptData(data: AdRewardPromptShownData): NitroAdRewardPromptData {
  return {
    mediatorName: data.mediatorName,
    adUnitId: data.adUnitId,
    placement: data.placement ?? undefined,
  }
}
