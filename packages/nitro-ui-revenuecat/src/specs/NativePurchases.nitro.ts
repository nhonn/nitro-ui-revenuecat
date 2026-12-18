import {
  BILLING_FEATURE,
  IN_APP_MESSAGE_TYPE,
  REFUND_REQUEST_STATUS,
} from '@revenuecat/purchases-typescript-internal'
import { Android, iOS, type AnyJSON, type HybridObject } from 'nitro-core'
import type { NitroAdFailedToLoadData } from './models/NitroAdFailedToLoadData'
import type { NitroAdImpressionData } from './models/NitroAdImpressionData'
import type { NitroAdRevenueData } from './models/NitroAdRevenueData'
import type { NitroAdRewardPromptData } from './models/NitroAdRewardPromptData'
import type { NitroConfiguredAdRewards } from './models/NitroConfiguredAdRewards'
import type { NitroCustomerAttribute } from './models/NitroCustomerAttribute'
import type { NitroCustomerInfo } from './models/NitroCustomerInfo'
import type { NitroCustomPaywallImpression } from './models/NitroCustomPaywallImpression'
import type { NitroIdentityCredential } from './models/NitroIdentityCredential'
import type { NitroIntroEligibility } from './models/NitroIntroEligibility'
import type { NitroLogInResult } from './models/NitroLogInResult'
import type { NitroLogLevel } from './models/NitroLogLevel'
import type { NitroMakePurchaseResult } from './models/NitroMakePurchaseResult'
import type { NitroOffering } from './models/NitroOffering'
import type { NitroOfferings } from './models/NitroOfferings'
import type { NitroProductQueryType } from './models/NitroProductQueryType'
import type { NitroPromotionalOffer } from './models/NitroPromotionalOffer'
import type { NitroPurchaseOptions } from './models/NitroPurchaseOptions'
import type { NitroPurchasesAreCompletedByType } from './models/NitroPurchasesAreCompletedByType'
import type { NitroPurchasesConfiguration } from './models/NitroPurchasesConfiguration'
import type { NitroPurchasesError } from './models/NitroPurchasesError'
import type { NitroRewardVerificationResult } from './models/NitroRewardVerificationResult'
import type { NitroRewardVerificationToken } from './models/NitroRewardVerificationToken'
import type { NitroStorefront } from './models/NitroStorefront'
import type { NitroStoreProduct } from './models/NitroStoreProduct'
import type { NitroStoreProductDiscount } from './models/NitroStoreProductDiscount'
import type { NitroStoreTransaction } from './models/NitroStoreTransaction'
import type { NitroSyncAmazonPurchaseOptions } from './models/NitroSyncAmazonPurchaseOptions'
import type { NitroVirtualCurrencies } from './models/NitroVirtualCurrencies'
import type { NitroWebPurchaseRedemptionResult } from './models/NitroWebPurchaseRedemptionResult'
import type { ReservedAttribute } from './ReservedAttribute'

export * from '#nitro/NativePurchases'

/**
 * Internal bridge to RevenueCat's purchases-hybrid-common. App code uses the typed `Purchases` facade instead.
 *
 * Operations that can fail report through an `onSuccess` and an `onError` callback, so the facade can raise a
 * `PurchasesError` with its code. Nitro calls these methods on the main thread, where NitroUI runs JavaScript, and
 * native code calls the callbacks there too.
 */
@iOS({ language: 'swift', implementation: { className: 'HybridNativePurchases' } })
@Android({ language: 'kotlin', implementation: { className: 'HybridNativePurchases' } })
export declare class NativePurchases extends HybridObject {
  // MARK: Configuration

  static configure(configuration: NitroPurchasesConfiguration): void
  static isConfigured(): boolean
  static setAllowSharingStoreAccount(allowSharing: boolean): void
  /** iOS only. Has no effect on Android. */
  static setSimulatesAskToBuyInSandbox(simulatesAskToBuyInSandbox: boolean): void
  static setPurchasesAreCompletedBy(purchasesAreCompletedBy: NitroPurchasesAreCompletedByType): void
  static setProxyURLString(url: string | undefined): void
  static getProxyURLString(): string | undefined
  static overridePreferredLocale(locale: string | undefined): void

  // MARK: Logging and listeners

  static setLogLevel(level: NitroLogLevel): void
  /** Replaces the native log handler. */
  static setLogHandler(handler: (logLevel: NitroLogLevel, message: string) => void): void
  /** Replaces the customer info listener. */
  static setCustomerInfoUpdateListener(listener: (customerInfo: NitroCustomerInfo) => void): void
  /**
   * iOS only. Replaces the promoted-purchase listener. Each call receives an id to pass to
   * {@linkcode NativePurchases.makeDeferredPurchase}.
   */
  static setShouldPurchasePromoProductListener(listener: (callbackId: number) => void): void
  /** Replaces the tracked event listener. Events are dictionaries without a fixed shape. */
  static setTrackedEventListener(listener: (event: Record<string, AnyJSON>) => void): void
  /** Android only. Replaces the debug event listener. Events are dictionaries without a fixed shape. */
  static setDebugEventListener(listener: (event: Record<string, AnyJSON>) => void): void
  /** Replaces the IAM authentication listeners. `onAccessTokenUpdated` receives `undefined` when the token was cleared. */
  static setAuthenticationListener(
    onError: (error: NitroPurchasesError) => void,
    onAccessTokenUpdated: (accessToken: string | undefined) => void,
  ): void

  // MARK: Customer and identity

  static getAppUserID(): string
  static isAnonymous(): boolean
  static getCustomerInfo(
    onSuccess: (customerInfo: NitroCustomerInfo) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void
  static logIn(
    appUserID: string,
    onSuccess: (logInResult: NitroLogInResult) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void
  static logOut(
    onSuccess: (customerInfo: NitroCustomerInfo) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void
  static logInWithIdentity(
    identity: NitroIdentityCredential,
    onSuccess: (customerInfo: NitroCustomerInfo) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void
  static getCurrentAccessToken(): string | undefined
  static invalidateCustomerInfoCache(): void
  /** Resolves `undefined` when the storefront is unknown. */
  static getStorefront(): Promise<NitroStorefront | undefined>

  // MARK: Offerings and products

  static getOfferings(
    onSuccess: (offerings: NitroOfferings) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void
  /** Resolves `undefined` when the placement has no offering or the offerings fail to load. */
  static getCurrentOfferingForPlacement(
    placementIdentifier: string,
  ): Promise<NitroOffering | undefined>
  static syncAttributesAndOfferingsIfNeeded(
    onSuccess: (offerings: NitroOfferings) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void
  /** `data` is Appstack's attribution dictionary, which has no fixed shape. */
  static setAppstackAttributionParams(
    data: Record<string, AnyJSON>,
    onSuccess: (offerings: NitroOfferings) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void
  static getProducts(
    productIdentifiers: string[],
    type: NitroProductQueryType,
    onSuccess: (products: NitroStoreProduct[]) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void
  /** Resolves with each product's eligibility, by product identifier. */
  static checkTrialOrIntroductoryPriceEligibility(
    productIdentifiers: string[],
  ): Promise<Record<string, NitroIntroEligibility>>
  /** iOS only. */
  static getPromotionalOffer(
    productIdentifier: string,
    discountIdentifier: string,
    onSuccess: (promotionalOffer: NitroPromotionalOffer) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void
  /** iOS 18 or later only. */
  static getEligibleWinBackOffers(
    productIdentifier: string,
    onSuccess: (winBackOffers: NitroStoreProductDiscount[]) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void

  // MARK: Purchases

  static purchase(
    options: NitroPurchaseOptions,
    onSuccess: (purchaseResult: NitroMakePurchaseResult) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void
  /** iOS only. Starts the promoted purchase identified by a `ShouldPurchasePromoProduct` callback id. */
  static makeDeferredPurchase(
    callbackId: number,
    onSuccess: (purchaseResult: NitroMakePurchaseResult) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void
  static restorePurchases(
    onSuccess: (customerInfo: NitroCustomerInfo) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void
  static syncPurchases(
    onSuccess: (customerInfo: NitroCustomerInfo) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void
  /** Android only. */
  static syncAmazonPurchase(options: NitroSyncAmazonPurchaseOptions): void
  /** iOS only. */
  static recordPurchase(
    productIdentifier: string,
    onSuccess: (transaction: NitroStoreTransaction) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void
  static canMakePayments(
    features: BILLING_FEATURE[],
    onSuccess: (canMakePayments: boolean) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void
  /** iOS only. */
  static presentCodeRedemptionSheet(): void
  /** iOS only. */
  static enableAdServicesAttributionTokenCollection(): void
  /** iOS only. */
  static beginRefundRequestForActiveEntitlement(
    onSuccess: (status: REFUND_REQUEST_STATUS) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void
  /** iOS only. */
  static beginRefundRequestForEntitlement(
    entitlementIdentifier: string,
    onSuccess: (status: REFUND_REQUEST_STATUS) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void
  /** iOS only. */
  static beginRefundRequestForProduct(
    productIdentifier: string,
    onSuccess: (status: REFUND_REQUEST_STATUS) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void
  /** iOS only. */
  static showManageSubscriptions(
    onSuccess: () => void,
    onError: (error: NitroPurchasesError) => void,
  ): void
  /** Shows the store's in-app messages. `undefined` shows every type. */
  static showInAppMessages(messageTypes: IN_APP_MESSAGE_TYPE[] | undefined): Promise<void>
  static isWebPurchaseRedemptionURL(url: string): boolean
  static redeemWebPurchase(
    url: string,
    onSuccess: (redemptionResult: NitroWebPurchaseRedemptionResult) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void

  // MARK: Virtual currencies

  static getVirtualCurrencies(
    onSuccess: (virtualCurrencies: NitroVirtualCurrencies) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void
  static getCachedVirtualCurrencies(): NitroVirtualCurrencies | undefined
  static invalidateVirtualCurrenciesCache(): void
  static spendVirtualCurrencies(
    amounts: Record<string, number>,
    reference: string | undefined,
    onSuccess: (virtualCurrencies: NitroVirtualCurrencies) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void

  // MARK: Customer attributes

  /** Sets each attribute, or clears it when its value is `undefined`. */
  static setAttributes(attributes: Record<string, string | undefined>): void
  static setReservedAttribute(attribute: ReservedAttribute, value: string | undefined): void
  static getAttributesForCurrentUser(): NitroCustomerAttribute[]
  static collectDeviceIdentifiers(): void
  /** `data` is AppsFlyer's conversion data, which has no fixed shape. */
  static setAppsFlyerConversionData(data: Record<string, AnyJSON>): void

  // MARK: Ads and paywall analytics

  static isAdTrackingEnabled(): boolean
  static setAdTrackingEnabled(enabled: boolean): void
  static trackAdDisplayed(data: NitroAdImpressionData): void
  static trackAdOpened(data: NitroAdImpressionData): void
  static trackAdLoaded(data: NitroAdImpressionData): void
  static trackAdRevenue(data: NitroAdRevenueData): void
  static trackAdFailedToLoad(data: NitroAdFailedToLoadData): void
  static trackAdRewardEarnedUnverified(data: NitroAdImpressionData): void
  static trackRewardedAdPromptShown(data: NitroAdRewardPromptData): void
  static trackRewardedAdPromptAccepted(data: NitroAdRewardPromptData): void
  static trackCustomPaywallImpression(impression: NitroCustomPaywallImpression): void
  /** Resolves `undefined` when the ad unit has no configured rewards. */
  static getAdRewards(
    adUnitId: string,
    onSuccess: (adRewards: NitroConfiguredAdRewards | undefined) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void
  static generateRewardVerificationToken(impressionId: string): NitroRewardVerificationToken
  static pollRewardVerification(
    clientTransactionId: string,
    trackingMetadata: NitroAdImpressionData | undefined,
    onSuccess: (verificationResult: NitroRewardVerificationResult) => void,
    onError: (error: NitroPurchasesError) => void,
  ): void
}
