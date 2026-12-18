internal import Foundation
internal import RevenueCat

extension PresentedOfferingContext {
  /// The RevenueCat context for a `NitroPresentedOfferingContext`.
  convenience init(_ context: NitroPresentedOfferingContext) {
    self.init(
      offeringIdentifier: context.offeringIdentifier,
      placementIdentifier: context.placementIdentifier,
      targetingContext: context.targetingContext.map {
        TargetingContext(revision: Int($0.revision), ruleId: $0.ruleId)
      }
    )
  }
}
