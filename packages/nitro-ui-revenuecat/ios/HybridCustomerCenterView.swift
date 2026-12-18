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
  private var onEvent: (any Callback<(AnyJSON), Void>)?
  /// The controller's delegate is weak, so the view keeps its forwarder.
  private var forwarder: CustomerCenterEventForwarder?

  override init() throws {
    try super.init()
    view.makeController = { [weak self] in self?.makeController() }
  }

  func setOptions(options: AnyJSON) throws {
    shouldShowCloseButton = try options.dictionary()?["shouldShowCloseButton"] as? Bool ?? true
    (view.controller as? CustomerCenterUIViewController)?.shouldShowCloseButton = shouldShowCloseButton
  }

  func setOnEvent(callback: (any Callback<(AnyJSON), Void>)?) throws {
    onEvent = callback
  }

  private func makeController() -> UIViewController? {
    let forwarder = CustomerCenterEventForwarder(emit: { [weak self] event in self?.onEvent?(event) })
    self.forwarder = forwarder
    let controller = CustomerCenterUIViewController()
    controller.delegate = forwarder
    controller.shouldShowCloseButton = shouldShowCloseButton
    return controller
  }
}
