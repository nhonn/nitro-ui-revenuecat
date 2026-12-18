import type { NitroCustomerInfo } from './NitroCustomerInfo'
import type { NitroPackage } from './NitroPackage'
import type { NitroPaywallInteractionEvent } from './NitroPaywallInteractionEvent'
import type { NitroPurchasesError } from './NitroPurchasesError'
import type { NitroStoreTransaction } from './NitroStoreTransaction'

/** Receives a paywall's events, named after react-native-purchases-ui's callbacks. */
export interface NitroPaywallListener {
  readonly onPurchaseStarted?: (packageBeingPurchased: NitroPackage) => void
  readonly onPurchaseCompleted?: (
    customerInfo: NitroCustomerInfo,
    storeTransaction: NitroStoreTransaction,
  ) => void
  readonly onPurchaseError?: (error: NitroPurchasesError) => void
  readonly onPurchaseCancelled?: () => void
  readonly onRestoreStarted?: () => void
  readonly onRestoreCompleted?: (customerInfo: NitroCustomerInfo) => void
  readonly onRestoreError?: (error: NitroPurchasesError) => void
  /** Answer with `NativePurchasesUI.resumePurchasePackageInitiated`. Only called with `jsResumesPurchase`. */
  readonly onPurchasePackageInitiated?: (
    packageBeingPurchased: NitroPackage,
    requestId: string,
  ) => void
  readonly onWebCheckoutOpened?: () => void
  readonly onUrlOpened?: (url: string) => void
  readonly onInteraction?: (interaction: NitroPaywallInteractionEvent) => void
  /** Embedded paywalls only. */
  readonly onDismiss?: () => void
  /** Embedded paywalls with purchase logic only. Answer with `NativePurchasesUI.resolvePurchaseLogicResult`. */
  readonly onPerformPurchase?: (packageToPurchase: NitroPackage, requestId: string) => void
  /** Embedded paywalls with purchase logic only. Answer with `NativePurchasesUI.resolvePurchaseLogicResult`. */
  readonly onPerformRestore?: (requestId: string) => void
}
