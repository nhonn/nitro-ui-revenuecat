internal import Foundation

/// The options `RevenueCatUI.Paywall` and the footer paywall pass to `PaywallView.setOptions`.
struct PaywallViewOptions {
  var offeringIdentifier: String?
  var presentedOfferingContext: [String: Any]?
  var fontFamily: String?
  var displayCloseButton = false
  var customVariables: [String: Any]?
  var footer = false
  var hasPurchaseLogic = false
  var jsResumesPurchase = false

  init(_ values: [String: Any]) {
    if let offering = values["offering"] as? [String: Any] {
      offeringIdentifier = offering["identifier"] as? String
      let packages = offering["availablePackages"] as? [[String: Any]]
      presentedOfferingContext = packages?.first?["presentedOfferingContext"] as? [String: Any]
    }
    fontFamily = (values["fontFamily"] as? String).flatMap { $0.isEmpty ? nil : $0 }
    displayCloseButton = values["displayCloseButton"] as? Bool ?? false
    customVariables = values["customVariables"] as? [String: Any]
    footer = values["footer"] as? Bool ?? false
    hasPurchaseLogic = values["hasPurchaseLogic"] as? Bool ?? false
    jsResumesPurchase = values["jsResumesPurchase"] as? Bool ?? false
  }
}
