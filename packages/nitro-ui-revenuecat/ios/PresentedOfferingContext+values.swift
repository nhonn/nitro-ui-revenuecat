internal import Foundation
internal import RevenueCat

extension PresentedOfferingContext {
  /// The context for `offeringIdentifier` from a serialized `PresentedOfferingContext`.
  convenience init(offeringIdentifier: String, values: [String: Any]) {
    let targeting = values["targetingContext"] as? [String: Any]
    let targetingContext: TargetingContext?
    if let revision = targeting?["revision"] as? Int, let ruleId = targeting?["ruleId"] as? String {
      targetingContext = TargetingContext(revision: revision, ruleId: ruleId)
    } else {
      targetingContext = nil
    }
    self.init(
      offeringIdentifier: offeringIdentifier,
      placementIdentifier: values["placementIdentifier"] as? String,
      targetingContext: targetingContext
    )
  }
}
