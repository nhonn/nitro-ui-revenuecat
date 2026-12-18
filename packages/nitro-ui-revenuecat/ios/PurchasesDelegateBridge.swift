internal import Foundation
internal import NitroModules
internal import PurchasesHybridCommon
internal import RevenueCat

/// Forwards the shared `Purchases` delegate's events to the JavaScript listeners.
///
/// RevenueCat calls its delegate on the main thread, where Nitro also runs JavaScript, so the waiting promoted
/// purchases need no lock.
final class PurchasesDelegateBridge: NSObject, PurchasesDelegate {
  static let shared = PurchasesDelegateBridge()

  var onCustomerInfoUpdated: (any Callback<(NitroCustomerInfo), Void>)?
  var onShouldPurchasePromoProduct: (any Callback<(Double), Void>)?

  /// Promoted purchases waiting for JavaScript, indexed by the callback id sent with the event.
  private var deferredPurchases: [StartPurchaseBlock] = []

  func purchases(_ purchases: Purchases, receivedUpdated customerInfo: CustomerInfo) {
    guard let onCustomerInfoUpdated else { return }
    do {
      onCustomerInfoUpdated(try NitroCustomerInfo(reader: DictionaryReader(CommonFunctionality.encode(customerInfo: customerInfo))))
    } catch {
      NSLog("[NitroUiRevenuecat] Skipped a customer info update it could not read: \(error)")
    }
  }

  func purchases(
    _ purchases: Purchases,
    readyForPromotedProduct product: StoreProduct,
    purchase startPurchase: @escaping StartPurchaseBlock
  ) {
    deferredPurchases.append(startPurchase)
    onShouldPurchasePromoProduct?(Double(deferredPurchases.count - 1))
  }

  /// The promoted purchase sent with `callbackId`, or `nil` for an unknown id.
  func deferredPurchase(callbackId: Double) -> StartPurchaseBlock? {
    guard let index = Int(exactly: callbackId), deferredPurchases.indices.contains(index) else {
      return nil
    }
    return deferredPurchases[index]
  }
}
