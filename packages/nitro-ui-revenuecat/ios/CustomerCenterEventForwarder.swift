internal import Foundation
internal import NitroModules
internal import PurchasesHybridCommonUI

/// Forwards one Customer Center's events to its JavaScript listener, named after react-native-purchases-ui's
/// callbacks.
final class CustomerCenterEventForwarder: NSObject, CustomerCenterViewControllerDelegateWrapper {
  private let listener: NitroCustomerCenterListener

  init(listener: NitroCustomerCenterListener) {
    self.listener = listener
  }

  func customerCenterViewControllerDidStartRestore(_ controller: CustomerCenterUIViewController) {
    listener.onRestoreStarted?()
  }

  func customerCenterViewController(
    _ controller: CustomerCenterUIViewController,
    didFinishRestoringWith customerInfoDictionary: [String: Any]
  ) {
    guard let callback = listener.onRestoreCompleted,
          let customerInfo = decode(NitroCustomerInfo.init(reader:), customerInfoDictionary) else { return }
    callback(customerInfo)
  }

  func customerCenterViewController(
    _ controller: CustomerCenterUIViewController,
    didFailRestoringWith errorDictionary: [String: Any]
  ) {
    guard let callback = listener.onRestoreFailed, let error = decode(NitroPurchasesError.init(reader:), errorDictionary) else { return }
    callback(error)
  }

  func customerCenterViewControllerDidShowManageSubscriptions(_ controller: CustomerCenterUIViewController) {
    listener.onShowingManageSubscriptions?()
  }

  func customerCenterViewController(
    _ controller: CustomerCenterUIViewController,
    didStartRefundRequestForProductWithID productID: String
  ) {
    listener.onRefundRequestStarted?(productID)
  }

  func customerCenterViewController(
    _ controller: CustomerCenterUIViewController,
    didCompleteRefundRequestForProductWithID productId: String,
    withStatus status: String
  ) {
    listener.onRefundRequestCompleted?(productId, REFUND_REQUEST_STATUS(fromString: status) ?? .error)
  }

  func customerCenterViewController(
    _ controller: CustomerCenterUIViewController,
    didCompleteFeedbackSurveyWithOptionID optionID: String
  ) {
    listener.onFeedbackSurveyCompleted?(optionID)
  }

  func customerCenterViewController(
    _ controller: CustomerCenterUIViewController,
    didSelectCustomerCenterManagementOption optionID: String,
    withURL url: String?
  ) {
    listener.onManagementOptionSelected?(optionID, url)
  }

  func customerCenterViewController(
    _ controller: CustomerCenterUIViewController,
    didSelectCustomAction actionID: String,
    withPurchaseIdentifier purchaseIdentifier: String?
  ) {
    listener.onCustomActionSelected?(actionID, purchaseIdentifier)
  }

  func customerCenterViewController(
    _ controller: CustomerCenterUIViewController,
    didSucceedWithPromotionalOffer offerId: String,
    customerInfoDictionary: [String: Any],
    transactionDictionary: [String: Any]
  ) {
    guard let callback = listener.onPromotionalOfferSucceeded,
          let customerInfo = decode(NitroCustomerInfo.init(reader:), customerInfoDictionary),
          let transaction = decode(NitroStoreTransaction.init(reader:), transactionDictionary) else { return }
    callback(customerInfo, transaction, offerId)
  }

  func customerCenterViewControllerWasDismissed(_ controller: CustomerCenterUIViewController) {
    listener.onDismiss?()
  }

  /// Decodes an event's value, or logs and returns `nil` when the SDK sent a value this module cannot read.
  private func decode<T>(_ decode: (DictionaryReader) throws -> T, _ dictionary: [String: Any]) -> T? {
    do {
      return try decode(DictionaryReader(dictionary))
    } catch {
      NSLog("[NitroUiRevenuecat] Skipped a Customer Center event it could not read: \(error)")
      return nil
    }
  }
}
