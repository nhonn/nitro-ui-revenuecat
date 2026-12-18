package com.margelo.nitro.nitrouirevenuecat

import com.revenuecat.purchases.hybridcommon.setAd
import com.revenuecat.purchases.hybridcommon.setAdGroup
import com.revenuecat.purchases.hybridcommon.setAdjustID
import com.revenuecat.purchases.hybridcommon.setAirbridgeDeviceID
import com.revenuecat.purchases.hybridcommon.setAirshipChannelID
import com.revenuecat.purchases.hybridcommon.setAppsflyerID
import com.revenuecat.purchases.hybridcommon.setCampaign
import com.revenuecat.purchases.hybridcommon.setCleverTapID
import com.revenuecat.purchases.hybridcommon.setCreative
import com.revenuecat.purchases.hybridcommon.setDisplayName
import com.revenuecat.purchases.hybridcommon.setEmail
import com.revenuecat.purchases.hybridcommon.setFBAnonymousID
import com.revenuecat.purchases.hybridcommon.setFirebaseAppInstanceID
import com.revenuecat.purchases.hybridcommon.setKeyword
import com.revenuecat.purchases.hybridcommon.setKochavaDeviceID
import com.revenuecat.purchases.hybridcommon.setMediaSource
import com.revenuecat.purchases.hybridcommon.setMixpanelDistinctID
import com.revenuecat.purchases.hybridcommon.setMparticleID
import com.revenuecat.purchases.hybridcommon.setOnesignalID
import com.revenuecat.purchases.hybridcommon.setOnesignalUserID
import com.revenuecat.purchases.hybridcommon.setPhoneNumber
import com.revenuecat.purchases.hybridcommon.setPostHogUserID
import com.revenuecat.purchases.hybridcommon.setPushToken
import com.revenuecat.purchases.hybridcommon.setSingularDeviceID
import com.revenuecat.purchases.hybridcommon.setTenjinAnalyticsInstallationID

/** Sets this reserved attribute through its purchases-hybrid-common setter. `null` clears it. */
internal fun ReservedAttribute.set(value: String?) {
  when (this) {
    ReservedAttribute.EMAIL -> setEmail(value)
    ReservedAttribute.PHONENUMBER -> setPhoneNumber(value)
    ReservedAttribute.DISPLAYNAME -> setDisplayName(value)
    ReservedAttribute.PUSHTOKEN -> setPushToken(value)
    ReservedAttribute.ADJUSTID -> setAdjustID(value)
    ReservedAttribute.APPSFLYERID -> setAppsflyerID(value)
    ReservedAttribute.FBANONYMOUSID -> setFBAnonymousID(value)
    ReservedAttribute.MPARTICLEID -> setMparticleID(value)
    ReservedAttribute.CLEVERTAPID -> setCleverTapID(value)
    ReservedAttribute.MIXPANELDISTINCTID -> setMixpanelDistinctID(value)
    ReservedAttribute.FIREBASEAPPINSTANCEID -> setFirebaseAppInstanceID(value)
    ReservedAttribute.TENJINANALYTICSINSTALLATIONID -> setTenjinAnalyticsInstallationID(value)
    ReservedAttribute.KOCHAVADEVICEID -> setKochavaDeviceID(value)
    ReservedAttribute.SINGULARDEVICEID -> setSingularDeviceID(value)
    ReservedAttribute.ONESIGNALID -> setOnesignalID(value)
    ReservedAttribute.ONESIGNALUSERID -> setOnesignalUserID(value)
    ReservedAttribute.AIRSHIPCHANNELID -> setAirshipChannelID(value)
    ReservedAttribute.POSTHOGUSERID -> setPostHogUserID(value)
    ReservedAttribute.AIRBRIDGEDEVICEID -> setAirbridgeDeviceID(value)
    ReservedAttribute.MEDIASOURCE -> setMediaSource(value)
    ReservedAttribute.CAMPAIGN -> setCampaign(value)
    ReservedAttribute.ADGROUP -> setAdGroup(value)
    ReservedAttribute.AD -> setAd(value)
    ReservedAttribute.KEYWORD -> setKeyword(value)
    ReservedAttribute.CREATIVE -> setCreative(value)
  }
}
