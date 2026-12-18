import { Android, iOS, type AnyJSON, type HybridObject } from 'nitro-core'
import type { AdEvent } from './AdEvent'
import type { ReservedAttribute } from './ReservedAttribute'

export * from '#nitro/NativePurchases'

/**
 * Internal bridge to RevenueCat's purchases-hybrid-common. App code uses the typed `Purchases` facade instead.
 *
 * Values cross as {@linkcode AnyJSON} in the shapes purchases-hybrid-common maps them to. Every method that returns
 * `Promise<AnyJSON>` resolves with an envelope, `{ "result": value }` on success or
 * `{ "error": { "code", "message", "info" } }` on failure, so the facade can raise a typed `PurchasesError`.
 * Calls into the SDK run on the main thread, where NitroUI runs JavaScript.
 */
@iOS({ language: 'swift', implementation: { className: 'HybridNativePurchases' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridNativePurchases' } })
export declare class NativePurchases extends HybridObject {
  // MARK: Configuration

  /** Configures the shared SDK instance. `configuration` holds the facade's normalized `PurchasesConfiguration`. */
  static configure(configuration: AnyJSON): void
  /** Whether the shared SDK instance has been configured. */
  static isConfigured(): boolean
  static setAllowSharingStoreAccount(allowSharing: boolean): void
  /** iOS only. Has no effect on Android. */
  static setSimulatesAskToBuyInSandbox(simulatesAskToBuyInSandbox: boolean): void
  static setPurchasesAreCompletedBy(purchasesAreCompletedBy: string): void
  static setProxyURLString(url: string | undefined): void
  static getProxyURLString(): string | undefined
  static overridePreferredLocale(locale: string | undefined): void

  // MARK: Logging and listeners

  static setLogLevel(level: string): void
  /** Replaces the native log handler. Each call receives `{ logLevel, message }`. */
  static setLogHandler(handler: (log: AnyJSON) => void): void
  /** Replaces the customer info listener. Each call receives the mapped `CustomerInfo`. */
  static setCustomerInfoUpdateListener(listener: (customerInfo: AnyJSON) => void): void
  /**
   * iOS only. Replaces the promoted-purchase listener. Each call receives an id to pass to
   * {@linkcode NativePurchases.makeDeferredPurchase}.
   */
  static setShouldPurchasePromoProductListener(listener: (callbackId: number) => void): void
  /** Replaces the tracked event listener. */
  static setTrackedEventListener(listener: (event: AnyJSON) => void): void
  /** Android only. Replaces the debug event listener. */
  static setDebugEventListener(listener: (event: AnyJSON) => void): void
  /**
   * Replaces the IAM authentication listeners. `onError` receives the error envelope's `error` value and
   * `onAccessTokenUpdated` the new token, or `undefined` when it was cleared.
   */
  static setAuthenticationListener(
    onError: (error: AnyJSON) => void,
    onAccessTokenUpdated: (accessToken: string | undefined) => void,
  ): void

  // MARK: Customer and identity

  static getAppUserID(): string
  static isAnonymous(): boolean
  static getCustomerInfo(): Promise<AnyJSON>
  static logIn(appUserID: string): Promise<AnyJSON>
  static logOut(): Promise<AnyJSON>
  static logInWithIdentity(identity: AnyJSON): Promise<AnyJSON>
  static getCurrentAccessToken(): string | undefined
  static invalidateCustomerInfoCache(): void
  static getStorefront(): Promise<AnyJSON>

  // MARK: Offerings and products

  static getOfferings(): Promise<AnyJSON>
  static getCurrentOfferingForPlacement(placementIdentifier: string): Promise<AnyJSON>
  static syncAttributesAndOfferingsIfNeeded(): Promise<AnyJSON>
  static setAppstackAttributionParams(data: AnyJSON): Promise<AnyJSON>
  static getProducts(productIdentifiers: string[], type: string): Promise<AnyJSON>
  static checkTrialOrIntroductoryPriceEligibility(productIdentifiers: string[]): Promise<AnyJSON>
  /** iOS only. */
  static getPromotionalOffer(
    productIdentifier: string,
    discountIdentifier: string,
  ): Promise<AnyJSON>
  /** iOS 18 or later only. */
  static getEligibleWinBackOffers(productIdentifier: string): Promise<AnyJSON>

  // MARK: Purchases

  /**
   * Purchases with purchases-hybrid-common's purchase parameters, such as `productIdentifier` or `packageIdentifier`,
   * `presentedOfferingContext`, `signedDiscountTimestamp`, `winBackOfferID`, `optionIdentifier` and the Google
   * product change fields.
   */
  static purchase(options: AnyJSON): Promise<AnyJSON>
  /** iOS only. Starts the promoted purchase identified by a `ShouldPurchasePromoProduct` callback id. */
  static makeDeferredPurchase(callbackId: number): Promise<AnyJSON>
  static restorePurchases(): Promise<AnyJSON>
  static syncPurchases(): Promise<AnyJSON>
  /** Android only. `options` holds the facade's `SyncAmazonPurchaseOptions`. */
  static syncAmazonPurchase(options: AnyJSON): Promise<AnyJSON>
  /** iOS only. */
  static recordPurchase(productIdentifier: string): Promise<AnyJSON>
  static canMakePayments(features: number[]): Promise<AnyJSON>
  /** iOS only. */
  static presentCodeRedemptionSheet(): void
  /** iOS only. */
  static enableAdServicesAttributionTokenCollection(): void
  /** iOS only. Resolves with `0` on success or `1` when the user cancelled. */
  static beginRefundRequestForActiveEntitlement(): Promise<AnyJSON>
  /** iOS only. */
  static beginRefundRequestForEntitlement(entitlementIdentifier: string): Promise<AnyJSON>
  /** iOS only. */
  static beginRefundRequestForProduct(productIdentifier: string): Promise<AnyJSON>
  /** iOS only. */
  static showManageSubscriptions(): Promise<AnyJSON>
  /** Shows the store's in-app messages. `undefined` shows every type. */
  static showInAppMessages(messageTypes: number[] | undefined): Promise<AnyJSON>
  static isWebPurchaseRedemptionURL(url: string): boolean
  static redeemWebPurchase(url: string): Promise<AnyJSON>

  // MARK: Virtual currencies

  static getVirtualCurrencies(): Promise<AnyJSON>
  static getCachedVirtualCurrencies(): AnyJSON
  static invalidateVirtualCurrenciesCache(): void
  static spendVirtualCurrencies(amounts: AnyJSON, reference: string | undefined): Promise<AnyJSON>

  // MARK: Customer attributes

  static setAttributes(attributes: AnyJSON): void
  static setReservedAttribute(attribute: ReservedAttribute, value: string | undefined): void
  static getAttributesForCurrentUser(): AnyJSON
  static collectDeviceIdentifiers(): void
  static setAppsFlyerConversionData(data: AnyJSON): void

  // MARK: Ads and paywall analytics

  static isAdTrackingEnabled(): boolean
  static setAdTrackingEnabled(enabled: boolean): void
  static trackAdEvent(event: AdEvent, data: AnyJSON): void
  static trackCustomPaywallImpression(data: AnyJSON): void
  static getAdRewards(adUnitId: string): Promise<AnyJSON>
  static generateRewardVerificationToken(impressionId: string): AnyJSON
  static pollRewardVerification(
    clientTransactionId: string,
    trackingMetadata: AnyJSON,
  ): Promise<AnyJSON>
}
