internal import PurchasesHybridCommon

extension AdEvent {
  /// Reports this ad event through its purchases-hybrid-common function.
  func track(_ data: [String: Any]) {
    switch self {
    case .addisplayed: CommonFunctionality.trackAdDisplayed(data)
    case .adopened: CommonFunctionality.trackAdOpened(data)
    case .adloaded: CommonFunctionality.trackAdLoaded(data)
    case .adrevenue: CommonFunctionality.trackAdRevenue(data)
    case .adfailedtoload: CommonFunctionality.trackAdFailedToLoad(data)
    case .adrewardearnedunverified: CommonFunctionality.trackAdRewardEarnedUnverified(data)
    case .rewardedadpromptshown: CommonFunctionality.trackRewardedAdPromptShown(data)
    case .rewardedadpromptaccepted: CommonFunctionality.trackRewardedAdPromptAccepted(data)
    }
  }
}
