internal import Foundation
internal import NitroModules
internal import PurchasesHybridCommonUI
internal import RevenueCatUI

/// Forwards one paywall's events to its JavaScript listener, named after react-native-purchases-ui's callbacks.
///
/// purchases-hybrid-common keeps a presentation's delegate until the paywall is dismissed, so this object must not
/// retain whatever owns the paywall.
final class PaywallEventForwarder: NSObject, PaywallViewControllerDelegateWrapper {
  private let listener: NitroPaywallListener?
  private let jsResumesPurchase: Bool
  private let onSizeChange: ((CGSize) -> Void)?

  /// - Parameters:
  ///   - jsResumesPurchase: Whether JavaScript resumes initiated purchases. Otherwise they proceed at once.
  ///   - onSizeChange: Called when an embedded paywall's content size changes.
  init(listener: NitroPaywallListener?, jsResumesPurchase: Bool, onSizeChange: ((CGSize) -> Void)? = nil) {
    self.listener = listener
    self.jsResumesPurchase = jsResumesPurchase
    self.onSizeChange = onSizeChange
  }

  func paywallViewController(_ controller: PaywallViewController, didStartPurchaseWith packageDictionary: [String: Any]) {
    guard let callback = listener?.onPurchaseStarted, let package = decode(NitroPackage.init(reader:), packageDictionary) else { return }
    callback(package)
  }

  func paywallViewController(
    _ controller: PaywallViewController,
    didFinishPurchasingWith customerInfoDictionary: [String: Any],
    transaction transactionDictionary: [String: Any]
  ) {
    guard let callback = listener?.onPurchaseCompleted,
          let customerInfo = decode(NitroCustomerInfo.init(reader:), customerInfoDictionary),
          let transaction = decode(NitroStoreTransaction.init(reader:), transactionDictionary) else { return }
    callback(customerInfo, transaction)
  }

  func paywallViewController(_ controller: PaywallViewController, didFailPurchasingWith errorDictionary: [String: Any]) {
    guard let callback = listener?.onPurchaseError, let error = decode(NitroPurchasesError.init(reader:), errorDictionary) else { return }
    callback(error)
  }

  func paywallViewControllerDidCancelPurchase(_ controller: PaywallViewController) {
    listener?.onPurchaseCancelled?()
  }

  func paywallViewControllerDidStartRestore(_ controller: PaywallViewController) {
    listener?.onRestoreStarted?()
  }

  func paywallViewController(_ controller: PaywallViewController, didFinishRestoringWith customerInfoDictionary: [String: Any]) {
    guard let callback = listener?.onRestoreCompleted,
          let customerInfo = decode(NitroCustomerInfo.init(reader:), customerInfoDictionary) else { return }
    callback(customerInfo)
  }

  func paywallViewController(_ controller: PaywallViewController, didFailRestoringWith errorDictionary: [String: Any]) {
    guard let callback = listener?.onRestoreError, let error = decode(NitroPurchasesError.init(reader:), errorDictionary) else { return }
    callback(error)
  }

  func paywallViewController(
    _ controller: PaywallViewController,
    didInitiatePurchaseWith packageDictionary: [String: Any],
    requestId: String
  ) {
    guard jsResumesPurchase, let callback = listener?.onPurchasePackageInitiated,
          let package = decode(NitroPackage.init(reader:), packageDictionary) else {
      PaywallProxy.resumePurchasePackageInitiated(requestId: requestId, shouldProceed: true)
      return
    }
    callback(package, requestId)
  }

  func paywallViewControllerDidOpenWebCheckout(_ controller: PaywallViewController) {
    listener?.onWebCheckoutOpened?()
  }

  func paywallViewController(_ controller: PaywallViewController, didOpenURL url: String) {
    listener?.onUrlOpened?(url)
  }

  func paywallViewController(_ controller: PaywallViewController, didTrackInteraction eventDictionary: [String: Any]) {
    guard let callback = listener?.onInteraction,
          let interaction = decode(NitroPaywallInteractionEvent.init(reader:), eventDictionary) else { return }
    callback(interaction)
  }

  func paywallViewControllerRequestedDismissal(_ controller: PaywallViewController) {
    listener?.onDismiss?()
  }

  func paywallViewController(_ controller: PaywallViewController, didChangeSizeTo size: CGSize) {
    onSizeChange?(size)
  }

  /// Decodes an event's value, or logs and returns `nil` when the SDK sent a value this module cannot read.
  private func decode<T>(_ decode: (DictionaryReader) throws -> T, _ dictionary: [String: Any]) -> T? {
    do {
      return try decode(DictionaryReader(dictionary))
    } catch {
      NSLog("[NitroUiRevenuecat] Skipped a paywall event it could not read: \(error)")
      return nil
    }
  }
}
