internal import Foundation
internal import NitroModules
internal import PurchasesHybridCommonUI
internal import UIKit

/// Nitro calls these methods on the main thread, where JavaScript runs, so they call purchases-hybrid-common's
/// main actor-isolated checkpoint API directly.
final class HybridNativePurchasesUI: HybridNativePurchasesUISpec {
  private static let paywallProxy = PaywallProxy()

  // MARK: Paywalls

  static func presentPaywall(
    options: NitroPresentPaywallOptions,
    listener: NitroPaywallListener?
  ) throws -> any Promise<NitroPaywallResult> {
    guard UIApplication.shared.hasForegroundRootViewController else {
      return Promise___NitroUiRevenuecat__NitroPaywallResult.resolved(with: .error)
    }
    let promise = Promise___NitroUiRevenuecat__NitroPaywallResult.pending()
    let delegate = listener.map { listener in
      PaywallEventForwarder(listener: listener, jsResumesPurchase: listener.onPurchasePackageInitiated != nil)
    }
    let resultHandler: (String) -> Void = { result in
      promise.resolve(result: NitroPaywallResult(fromString: result) ?? .error)
    }
    if options.requiredEntitlementIdentifier != nil {
      paywallProxy.presentPaywallIfNeeded(
        options: options.dictionary,
        purchaseLogicBridge: nil,
        delegate: delegate,
        paywallResultHandler: resultHandler
      )
    } else {
      paywallProxy.presentPaywall(
        options: options.dictionary,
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

  static func resolvePurchaseLogicResult(
    requestId: String,
    purchaseLogicResult: NitroPurchaseLogicResult,
    errorMessage: String?
  ) throws {
    HybridPurchaseLogicBridge.resolveResult(
      requestId: requestId,
      resultString: purchaseLogicResult.stringValue,
      errorMessage: errorMessage
    )
  }

  // MARK: Customer Center

  static func presentCustomerCenter(listener: NitroCustomerCenterListener?) throws -> any Promise<Void> {
    guard UIApplication.shared.hasForegroundRootViewController else {
      throw RuntimeError("The Customer Center needs a foreground window to present from.")
    }
    let promise = Promise_void.pending()
    CustomerCenterPresentation.present(listener: listener, completion: { promise.resolve() })
    return promise
  }

  // MARK: Checkpoints

  static func checkpoint(options: NitroCheckpointOptions) throws {
    let onPaywallPresentationRequested = options.onPaywallPresentationRequested
    let onErrorDialogRequested = options.onErrorDialogRequested
    CheckpointProxy.present(
      identifier: options.identifier,
      callId: options.callId,
      customVariables: options.customVariables?.mapValues(\.rawValue),
      presentationMode: options.presentationMode.stringValue,
      onPassed: { result in
        do {
          options.onPassed(try NitroCheckpointResult(reader: DictionaryReader(result)))
        } catch {
          options.onError("UNREADABLE_RESULT", "Could not read the checkpoint's result: \(error)")
        }
      },
      onError: { code, message in options.onError(code, message) },
      onPaywallPresentationRequested: onPaywallPresentationRequested.map { callback in
        { requestId, params in
          do {
            callback(requestId, try NitroPaywallPresentationParams(reader: DictionaryReader(params)))
          } catch {
            NSLog("[NitroUiRevenuecat] Could not read a checkpoint paywall presentation: \(error)")
            MainActor.assumeIsolated {
              CheckpointProxy.completePaywallPresentation(
                requestId: requestId,
                result: NitroPaywallPresentationResult.navigatedBack.stringValue
              )
            }
          }
        }
      },
      onErrorDialogRequested: onErrorDialogRequested.map { callback in
        { requestId, error in
          do {
            callback(requestId, try NitroCheckpointError(reader: DictionaryReader(error)))
          } catch {
            NSLog("[NitroUiRevenuecat] Could not read a checkpoint error: \(error)")
            MainActor.assumeIsolated { CheckpointProxy.resolveErrorDialog(requestId: requestId, outcome: nil) }
          }
        }
      }
    )
  }

  static func resolveErrorDialog(requestId: String, outcome: NitroErrorDialogOutcome) throws {
    MainActor.assumeIsolated {
      CheckpointProxy.resolveErrorDialog(requestId: requestId, outcome: outcome.dictionary)
    }
  }

  static func completePaywallPresentation(
    requestId: String,
    presentationResult: NitroPaywallPresentationResult
  ) throws {
    MainActor.assumeIsolated {
      CheckpointProxy.completePaywallPresentation(requestId: requestId, result: presentationResult.stringValue)
    }
  }

  static func detachPaywallPresenter(callId: String, activeRequestId: String?) throws {
    MainActor.assumeIsolated {
      CheckpointProxy.detachCheckpoint(callId: callId, activePaywallRequestId: activeRequestId)
    }
  }

  static func detachErrorDialogFactory(callId: String) throws {
    MainActor.assumeIsolated { CheckpointProxy.cancelErrorDialogs(callId: callId) }
  }
}
