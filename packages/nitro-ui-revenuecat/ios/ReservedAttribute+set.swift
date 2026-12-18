internal import PurchasesHybridCommon

extension ReservedAttribute {
  /// Sets this reserved attribute through its purchases-hybrid-common setter. `nil` clears it.
  func set(_ value: String?) {
    switch self {
    case .email: CommonFunctionality.setEmail(value)
    case .phonenumber: CommonFunctionality.setPhoneNumber(value)
    case .displayname: CommonFunctionality.setDisplayName(value)
    case .pushtoken: CommonFunctionality.setPushToken(value)
    case .adjustid: CommonFunctionality.setAdjustID(value)
    case .appsflyerid: CommonFunctionality.setAppsflyerID(value)
    case .fbanonymousid: CommonFunctionality.setFBAnonymousID(value)
    case .mparticleid: CommonFunctionality.setMparticleID(value)
    case .clevertapid: CommonFunctionality.setCleverTapID(value)
    case .mixpaneldistinctid: CommonFunctionality.setMixpanelDistinctID(value)
    case .firebaseappinstanceid: CommonFunctionality.setFirebaseAppInstanceID(value)
    case .tenjinanalyticsinstallationid: CommonFunctionality.setTenjinAnalyticsInstallationID(value)
    case .kochavadeviceid: CommonFunctionality.setKochavaDeviceID(value)
    case .singulardeviceid: CommonFunctionality.setSingularDeviceID(value)
    case .onesignalid: CommonFunctionality.setOnesignalID(value)
    case .onesignaluserid: CommonFunctionality.setOnesignalUserID(value)
    case .airshipchannelid: CommonFunctionality.setAirshipChannelID(value)
    case .posthoguserid: CommonFunctionality.setPostHogUserID(value)
    case .airbridgedeviceid: CommonFunctionality.setAirbridgeDeviceID(value)
    case .mediasource: CommonFunctionality.setMediaSource(value)
    case .campaign: CommonFunctionality.setCampaign(value)
    case .adgroup: CommonFunctionality.setAdGroup(value)
    case .ad: CommonFunctionality.setAd(value)
    case .keyword: CommonFunctionality.setKeyword(value)
    case .creative: CommonFunctionality.setCreative(value)
    }
  }
}
