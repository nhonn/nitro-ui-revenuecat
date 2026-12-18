internal import Foundation
internal import NitroModules
internal import PurchasesHybridCommonUI
internal import RevenueCatUI

/// Forwards one paywall's events to JavaScript, named after react-native-purchases-ui's callbacks.
///
/// purchases-hybrid-common keeps a presentation's delegate until the paywall is dismissed, so this object must not
/// retain whatever owns the paywall.
final class PaywallEventForwarder: NSObject, PaywallViewControllerDelegateWrapper {
  private let emit: (AnyJSON) -> Void
  private let jsResumesPurchase: Bool

  init(emit: @escaping (AnyJSON) -> Void, jsResumesPurchase: Bool) {
    self.emit = emit
    self.jsResumesPurchase = jsResumesPurchase
  }

  func paywallViewController(_ controller: PaywallViewController, didStartPurchaseWith packageDictionary: [String: Any]) {
    emit(UIEvent.make("onPurchaseStarted", ["packageBeingPurchased": packageDictionary]))
  }

  func paywallViewController(
    _ controller: PaywallViewController,
    didFinishPurchasingWith customerInfoDictionary: [String: Any],
    transaction transactionDictionary: [String: Any]
  ) {
    emit(UIEvent.make("onPurchaseCompleted", [
      "customerInfo": customerInfoDictionary,
      "storeTransaction": transactionDictionary,
    ]))
  }

  func paywallViewController(_ controller: PaywallViewController, didFailPurchasingWith errorDictionary: [String: Any]) {
    emit(UIEvent.make("onPurchaseError", ["error": errorDictionary]))
  }

  func paywallViewControllerDidCancelPurchase(_ controller: PaywallViewController) {
    emit(UIEvent.make("onPurchaseCancelled"))
  }

  func paywallViewControllerDidStartRestore(_ controller: PaywallViewController) {
    emit(UIEvent.make("onRestoreStarted"))
  }

  func paywallViewController(_ controller: PaywallViewController, didFinishRestoringWith customerInfoDictionary: [String: Any]) {
    emit(UIEvent.make("onRestoreCompleted", ["customerInfo": customerInfoDictionary]))
  }

  func paywallViewController(_ controller: PaywallViewController, didFailRestoringWith errorDictionary: [String: Any]) {
    emit(UIEvent.make("onRestoreError", ["error": errorDictionary]))
  }

  func paywallViewController(
    _ controller: PaywallViewController,
    didInitiatePurchaseWith packageDictionary: [String: Any],
    requestId: String
  ) {
    guard jsResumesPurchase else {
      PaywallProxy.resumePurchasePackageInitiated(requestId: requestId, shouldProceed: true)
      return
    }
    emit(UIEvent.make("onPurchasePackageInitiated", [
      "packageBeingPurchased": packageDictionary,
      "requestId": requestId,
    ]))
  }

  func paywallViewControllerDidOpenWebCheckout(_ controller: PaywallViewController) {
    emit(UIEvent.make("onWebCheckoutOpened"))
  }

  func paywallViewController(_ controller: PaywallViewController, didOpenURL url: String) {
    emit(UIEvent.make("onUrlOpened", ["url": url]))
  }

  func paywallViewController(_ controller: PaywallViewController, didTrackInteraction eventDictionary: [String: Any]) {
    emit(UIEvent.make("onInteraction", ["interaction": eventDictionary]))
  }

  func paywallViewControllerRequestedDismissal(_ controller: PaywallViewController) {
    emit(UIEvent.make("onDismiss"))
  }

  func paywallViewController(_ controller: PaywallViewController, didChangeSizeTo size: CGSize) {
    emit(UIEvent.make("onMeasure", ["height": size.height]))
  }

  func paywallViewControllerDidRequestPerformPurchase(
    _ controller: PaywallViewController,
    packageDictionary: [String: Any],
    requestId: String
  ) {
    emit(UIEvent.make("onPerformPurchase", ["packageBeingPurchased": packageDictionary, "requestId": requestId]))
  }

  func paywallViewControllerDidRequestPerformRestore(_ controller: PaywallViewController, requestId: String) {
    emit(UIEvent.make("onPerformRestore", ["requestId": requestId]))
  }
}
