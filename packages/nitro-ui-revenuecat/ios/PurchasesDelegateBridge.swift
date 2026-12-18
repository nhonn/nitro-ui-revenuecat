internal import Foundation
internal import NitroModules
internal import PurchasesHybridCommon
internal import RevenueCat

/// Forwards the shared `Purchases` delegate's events to the JavaScript listeners.
final class PurchasesDelegateBridge: NSObject, PurchasesDelegate {
  static let shared = PurchasesDelegateBridge()

  var onCustomerInfoUpdated: (any Callback<(AnyJSON), Void>)?
  var onShouldPurchasePromoProduct: (any Callback<(Double), Void>)?

  /// Promoted purchases waiting for JavaScript, indexed by the callback id sent with the event.
  private var deferredPurchases: [StartPurchaseBlock] = []

  func purchases(_ purchases: Purchases, receivedUpdated customerInfo: CustomerInfo) {
    let encoded = CommonFunctionality.encode(customerInfo: customerInfo)
    onCustomerInfoUpdated?(AnyJSON(jsonObject: encoded))
  }

  func purchases(
    _ purchases: Purchases,
    readyForPromotedProduct product: StoreProduct,
    purchase startPurchase: @escaping StartPurchaseBlock
  ) {
    DispatchQueue.main.async {
      self.deferredPurchases.append(startPurchase)
      self.onShouldPurchasePromoProduct?(Double(self.deferredPurchases.count - 1))
    }
  }

  /// The promoted purchase sent with `callbackId`, or `nil` for an unknown id.
  func deferredPurchase(callbackId: Double) -> StartPurchaseBlock? {
    guard let index = Int(exactly: callbackId), deferredPurchases.indices.contains(index) else {
      return nil
    }
    return deferredPurchases[index]
  }
}
