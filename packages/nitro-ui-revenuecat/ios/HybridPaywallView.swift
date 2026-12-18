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
  private var options: NitroPaywallViewOptions?
  private var listener: NitroPaywallListener?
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

  func setOptions(options next: NitroPaywallViewOptions) throws {
    let previous = options
    options = next
    updateForwarder()
    guard let controller = view.controller as? PaywallViewController else { return }
    // A created paywall keeps its purchase logic and custom variables; the rest can change.
    if let offeringIdentifier = next.offeringIdentifier, offeringIdentifier != previous?.offeringIdentifier {
      controller.update(
        with: offeringIdentifier,
        presentedOfferingContext: next.presentedOfferingContext.map(PresentedOfferingContext.init)
      )
    }
    if let fontFamily = next.fontFamily, fontFamily != previous?.fontFamily {
      controller.updateFont(with: fontFamily)
    }
    if next.displayCloseButton != previous?.displayCloseButton {
      controller.update(with: next.displayCloseButton)
    }
  }

  func setListener(listener: NitroPaywallListener?) throws {
    self.listener = listener
    updateForwarder()
  }

  /// Points the proxy at a forwarder for the current listener and options.
  private func updateForwarder() {
    let forwarder = PaywallEventForwarder(
      listener: listener,
      jsResumesPurchase: options?.jsResumesPurchase ?? false,
      onSizeChange: { [weak self] size in self?.resizeFooter(to: size) }
    )
    self.forwarder = forwarder
    proxy.delegate = forwarder
  }

  private func makeController() -> UIViewController? {
    guard let options else { return nil }
    let controller: PaywallViewController
    if options.footer {
      if let offeringIdentifier = options.offeringIdentifier {
        controller = proxy.createFooterPaywallView(
          offeringIdentifier: offeringIdentifier,
          presentedOfferingContext: options.presentedOfferingContext?.dictionary ?? [:]
        )
      } else {
        controller = proxy.createFooterPaywallView()
      }
    } else {
      let params = PaywallViewCreationParams()
      params.offeringIdentifier = options.offeringIdentifier
      params.presentedOfferingContext = options.presentedOfferingContext?.dictionary
      params.displayCloseButton = NSNumber(value: options.displayCloseButton)
      params.customVariables = options.customVariables?.mapValues(\.rawValue)
      if options.hasPurchaseLogic {
        let bridge = HybridPurchaseLogicBridge(
          onPerformPurchase: { [weak self] eventData in self?.performPurchase(eventData) },
          onPerformRestore: { [weak self] eventData in self?.performRestore(eventData) }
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

  /// Asks JavaScript's purchase logic to buy the package, or fails the request when it cannot.
  private func performPurchase(_ eventData: [String: Any]) {
    let reader = DictionaryReader(eventData)
    guard let requestId = try? reader.string(HybridPurchaseLogicBridge.eventKeyRequestId) else { return }
    guard let callback = listener?.onPerformPurchase else {
      HybridPurchaseLogicBridge.resolveResult(requestId: requestId, resultString: HybridPurchaseLogicBridge.resultError, errorMessage: "The paywall has no purchase logic.")
      return
    }
    do {
      callback(try reader.model(HybridPurchaseLogicBridge.eventKeyPackageBeingPurchased, NitroPackage.init(reader:)), requestId)
    } catch {
      HybridPurchaseLogicBridge.resolveResult(requestId: requestId, resultString: HybridPurchaseLogicBridge.resultError, errorMessage: "\(error)")
    }
  }

  /// Asks JavaScript's purchase logic to restore, or fails the request when it cannot.
  private func performRestore(_ eventData: [String: Any]) {
    guard let requestId = try? DictionaryReader(eventData).string(HybridPurchaseLogicBridge.eventKeyRequestId) else { return }
    guard let callback = listener?.onPerformRestore else {
      HybridPurchaseLogicBridge.resolveResult(requestId: requestId, resultString: HybridPurchaseLogicBridge.resultError, errorMessage: "The paywall has no purchase logic.")
      return
    }
    callback(requestId)
  }

  /// Resizes a footer paywall whose content height changed.
  private func resizeFooter(to size: CGSize) {
    guard options?.footer == true, Float(size.height) != footerHeight.value else { return }
    footerHeight.value = Float(size.height)
    invalidateLayout()
  }

  deinit {
    purchaseLogicBridge?.cancelPending()
  }
}
