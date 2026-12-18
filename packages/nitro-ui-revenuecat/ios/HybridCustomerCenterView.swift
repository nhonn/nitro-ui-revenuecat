internal import Foundation
internal import NitroModules
internal import NitroUIRenderer
internal import PurchasesHybridCommonUI
internal import UIKit

final class HybridCustomerCenterView: HybridCustomerCenterViewSpec {
  typealias AllowedChildrenType = Never

  let view = ViewControllerHostView(frame: .zero)
  let layoutNode = LayoutNode()
  var parentReference: (any HybridViewSpec)?
  var gestureRecognizers: [any HybridGestureRecognizerSpec] = []

  private var shouldShowCloseButton = true
  /// The controller's delegate is weak, so the view keeps its forwarder.
  private var forwarder: CustomerCenterEventForwarder?

  override init() throws {
    try super.init()
    view.makeController = { [weak self] in self?.makeController() }
  }

  func setShouldShowCloseButton(shouldShowCloseButton: Bool) throws {
    self.shouldShowCloseButton = shouldShowCloseButton
    (view.controller as? CustomerCenterUIViewController)?.shouldShowCloseButton = shouldShowCloseButton
  }

  func setListener(listener: NitroCustomerCenterListener?) throws {
    forwarder = listener.map(CustomerCenterEventForwarder.init(listener:))
    (view.controller as? CustomerCenterUIViewController)?.delegate = forwarder
  }

  private func makeController() -> UIViewController? {
    let controller = CustomerCenterUIViewController()
    controller.delegate = forwarder
    controller.shouldShowCloseButton = shouldShowCloseButton
    return controller
  }
}
