package com.margelo.nitro.nitrouirevenuecat

import com.revenuecat.purchases.hybridcommon.trackAdDisplayed
import com.revenuecat.purchases.hybridcommon.trackAdFailedToLoad
import com.revenuecat.purchases.hybridcommon.trackAdLoaded
import com.revenuecat.purchases.hybridcommon.trackAdOpened
import com.revenuecat.purchases.hybridcommon.trackAdRevenue
import com.revenuecat.purchases.hybridcommon.trackAdRewardEarnedUnverified
import com.revenuecat.purchases.hybridcommon.trackRewardedAdPromptAccepted
import com.revenuecat.purchases.hybridcommon.trackRewardedAdPromptShown

/** Reports this ad event through its purchases-hybrid-common function. */
internal fun AdEvent.track(data: Map<String, Any?>) {
  when (this) {
    AdEvent.ADDISPLAYED -> trackAdDisplayed(data)
    AdEvent.ADOPENED -> trackAdOpened(data)
    AdEvent.ADLOADED -> trackAdLoaded(data)
    AdEvent.ADREVENUE -> trackAdRevenue(data)
    AdEvent.ADFAILEDTOLOAD -> trackAdFailedToLoad(data)
    AdEvent.ADREWARDEARNEDUNVERIFIED -> trackAdRewardEarnedUnverified(data)
    AdEvent.REWARDEDADPROMPTSHOWN -> trackRewardedAdPromptShown(data)
    AdEvent.REWARDEDADPROMPTACCEPTED -> trackRewardedAdPromptAccepted(data)
  }
}
