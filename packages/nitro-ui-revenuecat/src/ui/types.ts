import type {
  CustomerInfo,
  PaywallInteractionEvent,
  PurchasesError,
  PurchasesOffering,
  PurchasesPackage,
  PurchasesStoreTransaction,
  REFUND_REQUEST_STATUS,
} from '@revenuecat/purchases-typescript-internal'
import type { CustomVariables } from './customVariables'

/** Callbacks for a paywall's purchase and restore flow. */
export interface PaywallCallbacks {
  onPurchaseStarted?: ({
    packageBeingPurchased,
  }: {
    packageBeingPurchased: PurchasesPackage
  }) => void
  onPurchaseCompleted?: ({
    customerInfo,
    storeTransaction,
  }: {
    customerInfo: CustomerInfo
    storeTransaction: PurchasesStoreTransaction
  }) => void
  onPurchaseError?: ({ error }: { error: PurchasesError }) => void
  onPurchaseCancelled?: () => void
  onRestoreStarted?: () => void
  onRestoreCompleted?: ({ customerInfo }: { customerInfo: CustomerInfo }) => void
  onRestoreError?: ({ error }: { error: PurchasesError }) => void
  /**
   * Called before a purchase starts. Call `resume(true)` to continue or `resume(false)` to stop, for example to log
   * the user in first. Without this callback purchases continue.
   */
  onPurchasePackageInitiated?: ({
    packageBeingPurchased,
    resume,
  }: {
    packageBeingPurchased: PurchasesPackage
    resume: (shouldProceed: boolean) => void
  }) => void
  onWebCheckoutOpened?: () => void
  onUrlOpened?: (url: string) => void
  /** Called for each interaction with the paywall's components. */
  onInteraction?: (event: PaywallInteractionEvent) => void
}

/** Options for `RevenueCatUI.presentPaywall`. */
export interface PresentPaywallParams {
  /** Whether the paywall shows a close button. Defaults to `true`. */
  displayCloseButton?: boolean
  /** The offering to show. Defaults to the current offering. */
  offering?: PurchasesOffering
  /**
   * A font family for the paywall's text. On iOS it names a font the app registered. On Android it names files in
   * `assets/fonts`: `name.ttf` or `name.otf`, with `_bold`, `_italic` and `_bold_italic` faces.
   */
  fontFamily?: string | null
  /** Values for the paywall's custom variables. */
  customVariables?: CustomVariables
  callbacks?: PaywallCallbacks
}

/** Options for `RevenueCatUI.presentPaywallIfNeeded`. */
export type PresentPaywallIfNeededParams = PresentPaywallParams & {
  /** The paywall is shown only when the user lacks this entitlement. */
  requiredEntitlementIdentifier: string
}

/** Options shared by embedded paywalls. */
export interface PaywallViewOptions {
  /** The offering to show. Defaults to the current offering. */
  offering?: PurchasesOffering | null
  /** A font family for the paywall's text. See {@link PresentPaywallParams.fontFamily}. */
  fontFamily?: string | null
  /** Values for the paywall's custom variables. Read when the paywall is first shown. */
  customVariables?: CustomVariables
}

/** Options for `RevenueCatUI.Paywall`. */
export interface FullScreenPaywallViewOptions extends PaywallViewOptions {
  /** Whether the paywall shows a close button. Defaults to `false`. */
  displayCloseButton?: boolean | false
}

/** Options for `RevenueCatUI.OriginalTemplatePaywallFooterContainerView`. */
export type FooterPaywallViewOptions = PaywallViewOptions

/** Customer Center management options. */
export type CustomerCenterManagementOption =
  | 'cancel'
  | 'custom_url'
  | 'missing_purchase'
  | 'refund_request'
  | 'change_plans'
  | 'unknown'
  | string

/** The option the user picked in the Customer Center. `url` is set for `custom_url`. */
export type CustomerCenterManagementOptionEvent =
  | { option: 'custom_url'; url: string }
  | { option: Exclude<CustomerCenterManagementOption, 'custom_url'>; url: null }

/** Callbacks for Customer Center events. */
export interface CustomerCenterCallbacks {
  onFeedbackSurveyCompleted?: ({
    feedbackSurveyOptionId,
  }: {
    feedbackSurveyOptionId: string
  }) => void
  onShowingManageSubscriptions?: () => void
  onRestoreCompleted?: ({ customerInfo }: { customerInfo: CustomerInfo }) => void
  onRestoreFailed?: ({ error }: { error: PurchasesError }) => void
  onRestoreStarted?: () => void
  /** iOS only. */
  onRefundRequestStarted?: ({ productIdentifier }: { productIdentifier: string }) => void
  /** iOS only. */
  onRefundRequestCompleted?: ({
    productIdentifier,
    refundRequestStatus,
  }: {
    productIdentifier: string
    refundRequestStatus: REFUND_REQUEST_STATUS
  }) => void
  onManagementOptionSelected?: (event: CustomerCenterManagementOptionEvent) => void
  onCustomActionSelected?: ({
    actionId,
    purchaseIdentifier,
  }: {
    actionId: string
    purchaseIdentifier: string | null
  }) => void
  onPromotionalOfferSucceeded?: ({
    customerInfo,
    transaction,
    offerId,
  }: {
    customerInfo: CustomerInfo
    transaction: PurchasesStoreTransaction
    offerId: string
  }) => void
}

/** Options for `RevenueCatUI.presentCustomerCenter`. */
export interface PresentCustomerCenterParams {
  callbacks?: CustomerCenterCallbacks
}
