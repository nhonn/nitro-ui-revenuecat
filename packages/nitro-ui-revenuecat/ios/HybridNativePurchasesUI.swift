internal import Foundation
internal import NitroModules
internal import PurchasesHybridCommonUI
internal import UIKit

final class HybridNativePurchasesUI: HybridNativePurchasesUISpec {
  private static let paywallProxy = PaywallProxy()

  // MARK: Paywalls

  static func presentPaywall(options: AnyJSON, onEvent: (any Callback<(AnyJSON), Void>)?) throws -> any Promise<String> {
    let promise = Promise_swift__String.pending()
    guard UIApplication.shared.hasForegroundRootViewController else {
      promise.resolve(result: "ERROR")
      return promise
    }
    var values = try options.dictionary() ?? [:]
    let jsResumesPurchase = values.removeValue(forKey: "jsResumesPurchase") as? Bool ?? false
    let delegate = onEvent.map { onEvent in
      PaywallEventForwarder(emit: { event in onEvent(event) }, jsResumesPurchase: jsResumesPurchase)
    }
    let resultHandler: (String) -> Void = { result in promise.resolve(result: result) }
    if values[PaywallProxy.PaywallOptionsKeys.requiredEntitlementIdentifier] is String {
      paywallProxy.presentPaywallIfNeeded(
        options: values,
        purchaseLogicBridge: nil,
        delegate: delegate,
        paywallResultHandler: resultHandler
      )
    } else {
      paywallProxy.presentPaywall(
        options: values,
        purchaseLogicBridge: nil,
        delegate: delegate,
        paywallResultHandler: resultHandler
      )
    }
    return promise
  }

  static func resumePurchasePackageInitiated(requestId: String, shouldProceed: Bool) throws {
    PaywallProxy.resumePurchasePackageInitiated(requestId: requestId, shouldProceed: shouldProceed)
  }

  static func resolvePurchaseLogicResult(requestId: String, purchaseLogicResult: String, errorMessage: String?) throws {
    HybridPurchaseLogicBridge.resolveResult(requestId: requestId, resultString: purchaseLogicResult, errorMessage: errorMessage)
  }

  // MARK: Customer Center

  static func presentCustomerCenter(options: AnyJSON, onEvent: (any Callback<(AnyJSON), Void>)?) throws -> any Promise<Void> {
    let promise = Promise_void.pending()
    guard UIApplication.shared.hasForegroundRootViewController else {
      throw RuntimeError("The Customer Center needs a foreground window to present from.")
    }
    let values = try options.dictionary() ?? [:]
    CustomerCenterPresentation.present(
      shouldShowCloseButton: values["shouldShowCloseButton"] as? Bool ?? true,
      onEvent: onEvent,
      completion: { promise.resolve() }
    )
    return promise
  }

  // MARK: Checkpoints

  static func checkpoint(
    identifier: String,
    callId: String,
    customVariables: AnyJSON,
    presentationMode: String,
    hasErrorDialogFactory: Bool,
    useCustomPresenter: Bool,
    onEvent: any Callback<(AnyJSON), Void>
  ) throws {
    CheckpointProxy.present(
      identifier: identifier,
      callId: callId,
      customVariables: try customVariables.dictionary(),
      presentationMode: presentationMode,
      onPassed: { result in onEvent(UIEvent.make("passed", ["result": result])) },
      onError: { code, message in onEvent(UIEvent.make("error", ["code": code, "message": message])) },
      onPaywallPresentationRequested: useCustomPresenter
        ? { requestId, params in
          onEvent(UIEvent.make("paywallPresentation", ["requestId": requestId, "params": params]))
        }
        : nil,
      onErrorDialogRequested: hasErrorDialogFactory
        ? { requestId, error in
          onEvent(UIEvent.make("errorDialogRequested", ["requestId": requestId, "error": error]))
        }
        : nil
    )
  }

  // The checkpoint answers below are main actor-isolated in hybrid-common, and Nitro calls them from the JS thread.

  static func resolveErrorDialog(requestId: String, outcome: AnyJSON) throws {
    let outcome = try outcome.dictionary()
    DispatchQueue.main.async {
      MainActor.assumeIsolated { CheckpointProxy.resolveErrorDialog(requestId: requestId, outcome: outcome) }
    }
  }

  static func completePaywallPresentation(requestId: String, presentationResult: String) throws {
    DispatchQueue.main.async {
      MainActor.assumeIsolated { CheckpointProxy.completePaywallPresentation(requestId: requestId, result: presentationResult) }
    }
  }

  static func detachPaywallPresenter(callId: String, activeRequestId: String?) throws {
    DispatchQueue.main.async {
      MainActor.assumeIsolated {
        CheckpointProxy.detachCheckpoint(callId: callId, activePaywallRequestId: activeRequestId)
      }
    }
  }

  static func detachErrorDialogFactory(callId: String) throws {
    DispatchQueue.main.async {
      MainActor.assumeIsolated { CheckpointProxy.cancelErrorDialogs(callId: callId) }
    }
  }
}
