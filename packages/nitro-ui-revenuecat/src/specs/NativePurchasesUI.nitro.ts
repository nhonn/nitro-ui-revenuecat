import { Android, iOS, type AnyJSON, type HybridObject } from 'nitro-core'

export * from '#nitro/NativePurchasesUI'

/**
 * Internal bridge to purchases-hybrid-common's paywall, Customer Center and checkpoint UI. App code uses the typed
 * `RevenueCatUI` facade instead.
 *
 * Each presentation or checkpoint reports its events through its own `onEvent` callback, as `{ "type": name, ...body }`
 * objects whose bodies match react-native-purchases-ui's native events. Calls run on the main thread.
 */
@iOS({ language: 'swift', implementation: { className: 'HybridNativePurchasesUI' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridNativePurchasesUI' } })
export declare class NativePurchasesUI extends HybridObject {
  // MARK: Paywalls

  /**
   * Presents a paywall and resolves with its `PAYWALL_RESULT` name once it is dismissed.
   *
   * `options` holds `offeringIdentifier`, `presentedOfferingContext`, `displayCloseButton`, `fontName`,
   * `customVariables` and `jsResumesPurchase`. With `requiredEntitlementIdentifier`, the paywall is only presented
   * when the user lacks that entitlement, and resolves `NOT_PRESENTED` otherwise. Without `onEvent`, no events are
   * reported and initiated purchases proceed.
   */
  static presentPaywall(
    options: AnyJSON,
    onEvent: ((event: AnyJSON) => void) | undefined,
  ): Promise<string>
  /** Answers an `onPurchasePackageInitiated` event: `shouldProceed` continues or stops the purchase. */
  static resumePurchasePackageInitiated(requestId: string, shouldProceed: boolean): void
  /** Answers an `onPerformPurchase` or `onPerformRestore` event of a paywall view with app purchase logic. */
  static resolvePurchaseLogicResult(
    requestId: string,
    purchaseLogicResult: string,
    errorMessage: string | undefined,
  ): void

  // MARK: Customer Center

  /** Presents the Customer Center and resolves once it is dismissed. `options` holds `shouldShowCloseButton`. */
  static presentCustomerCenter(
    options: AnyJSON,
    onEvent: ((event: AnyJSON) => void) | undefined,
  ): Promise<void>

  // MARK: Checkpoints

  /**
   * Starts a checkpoint. `onEvent` receives `passed`, `error`, `errorDialogRequested` and `paywallPresentation`
   * events, the last two only when `hasErrorDialogFactory` and `useCustomPresenter` are set.
   */
  static checkpoint(
    identifier: string,
    callId: string,
    customVariables: AnyJSON,
    presentationMode: string,
    hasErrorDialogFactory: boolean,
    useCustomPresenter: boolean,
    onEvent: (event: AnyJSON) => void,
  ): void
  /** Answers an `errorDialogRequested` event with `{ type, dialog? }`. */
  static resolveErrorDialog(requestId: string, outcome: AnyJSON): void
  /** Answers a `paywallPresentation` event with its `PAYWALL_PRESENTATION_RESULT` name. */
  static completePaywallPresentation(requestId: string, presentationResult: string): void
  /** Stops custom paywall presentation for a checkpoint whose caller stopped listening. */
  static detachPaywallPresenter(callId: string, activeRequestId: string | undefined): void
  /** Stops error dialog requests for a checkpoint whose caller stopped listening. */
  static detachErrorDialogFactory(callId: string): void
}
