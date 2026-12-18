import { Android, iOS, type HybridObject } from 'nitro-core'
import type { NitroCheckpointOptions } from './models/NitroCheckpointOptions'
import type { NitroCustomerCenterListener } from './models/NitroCustomerCenterListener'
import type { NitroErrorDialogOutcome } from './models/NitroErrorDialogOutcome'
import type { NitroPaywallListener } from './models/NitroPaywallListener'
import type { NitroPaywallPresentationResult } from './models/NitroPaywallPresentationResult'
import type { NitroPaywallResult } from './models/NitroPaywallResult'
import type { NitroPresentPaywallOptions } from './models/NitroPresentPaywallOptions'
import type { NitroPurchaseLogicResult } from './models/NitroPurchaseLogicResult'

export * from '#nitro/NativePurchasesUI'

/**
 * Internal bridge to purchases-hybrid-common's paywall, Customer Center and checkpoint UI. App code uses the typed
 * `RevenueCatUI` facade instead.
 *
 * Nitro calls these methods on the main thread, where NitroUI runs JavaScript, and native code calls the listeners
 * there too.
 */
@iOS({ language: 'swift', implementation: { className: 'HybridNativePurchasesUI' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridNativePurchasesUI' } })
export declare class NativePurchasesUI extends HybridObject {
  // MARK: Paywalls

  /**
   * Presents a paywall and resolves once it is dismissed. Without a listener, no events are reported and initiated
   * purchases proceed; with one, they wait for `onPurchasePackageInitiated` when the listener has it.
   */
  static presentPaywall(
    options: NitroPresentPaywallOptions,
    listener: NitroPaywallListener | undefined,
  ): Promise<NitroPaywallResult>
  /** Answers an `onPurchasePackageInitiated` event: `shouldProceed` continues or stops the purchase. */
  static resumePurchasePackageInitiated(requestId: string, shouldProceed: boolean): void
  /** Answers an `onPerformPurchase` or `onPerformRestore` event of a paywall view with app purchase logic. */
  static resolvePurchaseLogicResult(
    requestId: string,
    purchaseLogicResult: NitroPurchaseLogicResult,
    errorMessage: string | undefined,
  ): void

  // MARK: Customer Center

  /** Presents the Customer Center and resolves once it is dismissed. */
  static presentCustomerCenter(listener: NitroCustomerCenterListener | undefined): Promise<void>

  // MARK: Checkpoints

  /** Starts a checkpoint. */
  static checkpoint(options: NitroCheckpointOptions): void
  /** Answers an `onErrorDialogRequested` event. */
  static resolveErrorDialog(requestId: string, outcome: NitroErrorDialogOutcome): void
  /** Answers an `onPaywallPresentationRequested` event. */
  static completePaywallPresentation(
    requestId: string,
    presentationResult: NitroPaywallPresentationResult,
  ): void
  /** Stops custom paywall presentation for a checkpoint whose caller stopped listening. */
  static detachPaywallPresenter(callId: string, activeRequestId: string | undefined): void
  /** Stops error dialog requests for a checkpoint whose caller stopped listening. */
  static detachErrorDialogFactory(callId: string): void
}
