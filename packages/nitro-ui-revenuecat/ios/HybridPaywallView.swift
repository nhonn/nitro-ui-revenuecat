internal import Foundation
internal import NitroLayout
internal import NitroModules
internal import NitroUIRenderer
internal import PurchasesHybridCommonUI
internal import RevenueCat
// `update(with:presentedOfferingContext:)` is SPI for hybrid SDKs.
@_spi(Internal) internal import RevenueCatUI
internal import UIKit

final class HybridPaywallView: HybridPaywallViewSpec {
  typealias AllowedChildrenType = Never

  let view: ViewControllerHostView
  let layoutNode: LayoutNode
  var parentReference: (any HybridViewSpec)?
  var gestureRecognizers: [any HybridGestureRecognizerSpec] = []

  /// Owns the paywall's delegate: each view gets its own proxy so its events reach only its forwarder.
  private let proxy = PaywallProxy()
  private var forwarder: PaywallEventForwarder?
  private var purchaseLogicBridge: HybridPurchaseLogicBridge?
  private var options: PaywallViewOptions?
  private var onEvent: (any Callback<(AnyJSON), Void>)?
  /// The footer paywall's content height, which the layout uses when the `layout` prop leaves the height open.
  private let footerHeight: FooterHeight

  override init() throws {
    let host = ViewControllerHostView(frame: .zero)
    let footerHeight = FooterHeight()
    view = host
    self.footerHeight = footerHeight
    layoutNode = LayoutNode(measure: { width, widthMode, height, heightMode in
      let measuredWidth = widthMode == NLMeasureUndefined ? 0 : width
      let measuredHeight: Float
      switch heightMode {
      case NLMeasureExactly: measuredHeight = height
      case NLMeasureAtMost: measuredHeight = min(footerHeight.value, height)
      default: measuredHeight = footerHeight.value
      }
      return NLSize(width: measuredWidth, height: measuredHeight)
    })
    try super.init()
    host.makeController = { [weak self] in self?.makeController() }
  }

  func setOptions(options: AnyJSON) throws {
    let next = PaywallViewOptions(try options.dictionary() ?? [:])
    defer { self.options = next }
    guard let controller = view.controller as? PaywallViewController else { return }
    // A created paywall keeps its purchase logic and custom variables; the rest can change.
    if let offeringIdentifier = next.offeringIdentifier, offeringIdentifier != self.options?.offeringIdentifier {
      controller.update(
        with: offeringIdentifier,
        presentedOfferingContext: next.presentedOfferingContext.flatMap {
          PresentedOfferingContext(offeringIdentifier: offeringIdentifier, values: $0)
        }
      )
    }
    if let fontFamily = next.fontFamily, fontFamily != self.options?.fontFamily {
      controller.updateFont(with: fontFamily)
    }
    if next.displayCloseButton != self.options?.displayCloseButton {
      controller.update(with: next.displayCloseButton)
    }
  }

  func setOnEvent(callback: (any Callback<(AnyJSON), Void>)?) throws {
    onEvent = callback
  }

  private func emit(_ event: AnyJSON) {
    onEvent?(event)
  }

  private func makeController() -> UIViewController? {
    guard let options else { return nil }
    let forwarder = PaywallEventForwarder(emit: { [weak self] event in
      self?.handle(event)
    }, jsResumesPurchase: options.jsResumesPurchase)
    self.forwarder = forwarder
    proxy.delegate = forwarder

    let controller: PaywallViewController
    if options.footer {
      if let offeringIdentifier = options.offeringIdentifier {
        controller = proxy.createFooterPaywallView(
          offeringIdentifier: offeringIdentifier,
          presentedOfferingContext: options.presentedOfferingContext ?? [:]
        )
      } else {
        controller = proxy.createFooterPaywallView()
      }
    } else {
      let params = PaywallViewCreationParams()
      params.offeringIdentifier = options.offeringIdentifier
      params.presentedOfferingContext = options.presentedOfferingContext
      params.displayCloseButton = NSNumber(value: options.displayCloseButton)
      params.customVariables = options.customVariables
      if options.hasPurchaseLogic {
        let bridge = HybridPurchaseLogicBridge(
          onPerformPurchase: { [weak self] data in self?.emit(UIEvent.make("onPerformPurchase", data)) },
          onPerformRestore: { [weak self] data in self?.emit(UIEvent.make("onPerformRestore", data)) }
        )
        purchaseLogicBridge = bridge
        params.purchaseLogicBridge = bridge
      }
      controller = proxy.createPaywallView(params: params)
    }
    if let fontFamily = options.fontFamily {
      controller.updateFont(with: fontFamily)
    }
    return controller
  }

  /// Forwards an event, and resizes a footer paywall whose content height changed.
  private func handle(_ event: AnyJSON) {
    if let values = try? event.dictionary(), values["type"] as? String == "onMeasure",
       let height = values["height"] as? Double {
      guard options?.footer == true, Float(height) != footerHeight.value else { return }
      footerHeight.value = Float(height)
      invalidateLayout()
      return
    }
    emit(event)
  }

  deinit {
    purchaseLogicBridge?.cancelPending()
  }
}
