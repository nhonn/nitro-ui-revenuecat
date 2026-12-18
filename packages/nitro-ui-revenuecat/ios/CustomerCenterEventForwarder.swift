internal import Foundation
internal import NitroModules
internal import PurchasesHybridCommonUI

/// Forwards one Customer Center's events to JavaScript, named after react-native-purchases-ui's callbacks.
final class CustomerCenterEventForwarder: NSObject, CustomerCenterViewControllerDelegateWrapper {
  private let emit: (AnyJSON) -> Void

  init(emit: @escaping (AnyJSON) -> Void) {
    self.emit = emit
  }

  func customerCenterViewControllerDidStartRestore(_ controller: CustomerCenterUIViewController) {
    emit(UIEvent.make("onRestoreStarted"))
  }

  func customerCenterViewController(
    _ controller: CustomerCenterUIViewController,
    didFinishRestoringWith customerInfoDictionary: [String: Any]
  ) {
    emit(UIEvent.make("onRestoreCompleted", ["customerInfo": customerInfoDictionary]))
  }

  func customerCenterViewController(
    _ controller: CustomerCenterUIViewController,
    didFailRestoringWith errorDictionary: [String: Any]
  ) {
    emit(UIEvent.make("onRestoreFailed", ["error": errorDictionary]))
  }

  func customerCenterViewControllerDidShowManageSubscriptions(_ controller: CustomerCenterUIViewController) {
    emit(UIEvent.make("onShowingManageSubscriptions"))
  }

  func customerCenterViewController(
    _ controller: CustomerCenterUIViewController,
    didStartRefundRequestForProductWithID productID: String
  ) {
    emit(UIEvent.make("onRefundRequestStarted", ["productIdentifier": productID]))
  }

  func customerCenterViewController(
    _ controller: CustomerCenterUIViewController,
    didCompleteRefundRequestForProductWithID productId: String,
    withStatus status: String
  ) {
    emit(UIEvent.make("onRefundRequestCompleted", ["productIdentifier": productId, "refundRequestStatus": status]))
  }

  func customerCenterViewController(
    _ controller: CustomerCenterUIViewController,
    didCompleteFeedbackSurveyWithOptionID optionID: String
  ) {
    emit(UIEvent.make("onFeedbackSurveyCompleted", ["feedbackSurveyOptionId": optionID]))
  }

  func customerCenterViewController(
    _ controller: CustomerCenterUIViewController,
    didSelectCustomerCenterManagementOption optionID: String,
    withURL url: String?
  ) {
    emit(UIEvent.make("onManagementOptionSelected", ["option": optionID, "url": url ?? NSNull()]))
  }

  func customerCenterViewController(
    _ controller: CustomerCenterUIViewController,
    didSelectCustomAction actionID: String,
    withPurchaseIdentifier purchaseIdentifier: String?
  ) {
    emit(UIEvent.make("onCustomActionSelected", ["actionId": actionID, "purchaseIdentifier": purchaseIdentifier ?? NSNull()]))
  }

  func customerCenterViewController(
    _ controller: CustomerCenterUIViewController,
    didSucceedWithPromotionalOffer offerId: String,
    customerInfoDictionary: [String: Any],
    transactionDictionary: [String: Any]
  ) {
    emit(UIEvent.make("onPromotionalOfferSucceeded", [
      "customerInfo": customerInfoDictionary,
      "transaction": transactionDictionary,
      "offerId": offerId,
    ]))
  }

  func customerCenterViewControllerWasDismissed(_ controller: CustomerCenterUIViewController) {
    emit(UIEvent.make("onDismiss"))
  }
}
