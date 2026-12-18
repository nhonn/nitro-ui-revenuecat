internal import Foundation
internal import NitroModules
internal import PurchasesHybridCommonUI

/// One presented Customer Center. `CustomerCenterProxy` holds its delegate weakly, so each presentation keeps its
/// proxy and event forwarder alive until the Customer Center is dismissed.
final class CustomerCenterPresentation {
  private static var active: [ObjectIdentifier: CustomerCenterPresentation] = [:]

  private let proxy = CustomerCenterProxy()
  private let forwarder: CustomerCenterEventForwarder?

  private init(listener: NitroCustomerCenterListener?) {
    forwarder = listener.map(CustomerCenterEventForwarder.init(listener:))
  }

  /// Presents the Customer Center and calls `completion` once it is dismissed.
  static func present(listener: NitroCustomerCenterListener?, completion: @escaping () -> Void) {
    let presentation = CustomerCenterPresentation(listener: listener)
    let id = ObjectIdentifier(presentation)
    active[id] = presentation
    presentation.proxy.delegate = presentation.forwarder
    presentation.proxy.shouldShowCloseButton = true
    presentation.proxy.present {
      active.removeValue(forKey: id)
      completion()
    }
  }
}
