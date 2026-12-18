import type { NitroCustomVariableValue } from './NitroCustomVariableValue'
import type { NitroPresentedOfferingContext } from './NitroPresentedOfferingContext'

/**
 * The options of an embedded paywall. The paywall is created from the first options, so `footer`,
 * `hasPurchaseLogic`, `jsResumesPurchase` and `customVariables` only apply before it is first shown.
 */
export interface NitroPaywallViewOptions {
  readonly offeringIdentifier?: string
  readonly presentedOfferingContext?: NitroPresentedOfferingContext
  readonly fontFamily?: string
  readonly displayCloseButton: boolean
  readonly customVariables?: Record<string, NitroCustomVariableValue>
  /** An original-template footer paywall, which sizes its height to its content. */
  readonly footer: boolean
  /** Whether the app's purchase logic performs purchases and restores, through `onPerformPurchase` and `onPerformRestore`. */
  readonly hasPurchaseLogic: boolean
  /** Whether purchases wait for `onPurchasePackageInitiated` to answer. */
  readonly jsResumesPurchase: boolean
}
