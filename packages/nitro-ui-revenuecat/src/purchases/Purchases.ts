import {
  BILLING_FEATURE,
  BILLING_PLAN_TYPE,
  DEVICE_IDENTIFIER_COLLECTION_MODE,
  ENTITLEMENT_VERIFICATION_MODE,
  IDENTITY_SOURCE,
  IN_APP_MESSAGE_TYPE,
  INTRO_ELIGIBILITY_STATUS,
  LOG_LEVEL,
  PACKAGE_TYPE,
  PRODUCT_CATEGORY,
  PRORATION_MODE,
  PURCHASE_TYPE,
  PURCHASES_ARE_COMPLETED_BY_TYPE,
  PURCHASES_ERROR_CODE,
  REFUND_REQUEST_STATUS,
  STORE_REPLACEMENT_MODE,
  STOREKIT_VERSION,
  UninitializedPurchasesError,
  UnsupportedPlatformError,
  VERIFICATION_RESULT,
  type AccessTokenUpdatedListener,
  type AuthenticationErrorListener,
  type ConfiguredAdRewards,
  type CustomerAttribute,
  type CustomerInfo,
  type CustomerInfoUpdateListener,
  type GoogleProductChangeInfo,
  type IdentityCredential,
  type IntroEligibility,
  type LogHandler,
  type LogInResult,
  type MakePurchaseResult,
  type PurchaseParams,
  type PurchasesAreCompletedBy,
  type PurchasesAreCompletedByMyApp,
  type PurchasesEntitlementInfo,
  type PurchasesOffering,
  type PurchasesOfferings,
  type PurchasesPackage,
  type PurchasesPromotionalOffer,
  type PurchasesStoreProduct,
  type PurchasesStoreProductDiscount,
  type PurchasesStoreTransaction,
  type PurchasesVirtualCurrencies,
  type PurchasesWinBackOffer,
  type ShouldPurchasePromoProductListener,
  type Storefront,
  type StoreProductChangeInfo,
  type SubscriptionOption,
  type UpgradeInfo,
  type WebPurchaseRedemption,
  type WebPurchaseRedemptionResult,
} from '@revenuecat/purchases-typescript-internal'
import { Platform } from 'nitro-ui-core'
import { NativePurchases } from '../specs/NativePurchases.nitro'
import type { ReservedAttribute } from '../specs/ReservedAttribute'
import type {
  RewardedAdTrackingMetadata,
  RewardVerificationResult,
  RewardVerificationToken,
} from './adTypes'
import {
  accessTokenUpdatedListeners,
  authenticationErrorListeners,
  customerInfoUpdateListeners,
  debugEventListeners,
  hasLogHandler,
  installAuthenticationListener,
  installDebugEventListener,
  installNativeListeners,
  installTrackedEventListener,
  setLogHandler,
  shouldPurchasePromoProductListeners,
  trackedEventListeners,
} from './listeners'
import {
  toConfiguredAdRewards,
  toCustomerAttribute,
  toCustomerInfo,
  toIntroEligibility,
  toLogInResult,
  toMakePurchaseResult,
  toNitroPresentedOfferingContext,
  toOffering,
  toOfferings,
  toPromotionalOffer,
  toRewardVerificationResult,
  toRewardVerificationToken,
  toStorefront,
  toStoreProduct,
  toStoreTransaction,
  toVirtualCurrencies,
  toWebPurchaseRedemptionResult,
  toWinBackOffer,
} from './models'
import { nativeCall } from './purchasesError'
import { toJSONRecord } from './jsonRecord'
import { toNitroAdImpressionData } from './adData'
import { promised } from './promised'
import { throwIfNotConfigured, throwUnlessPlatform } from './platformGuards'
import { envApiKey } from './envApiKey'
import { PurchasesAdTracker } from './PurchasesAdTracker'
import {
  packageOptions,
  productChangeOptions,
  purchaseParamsOptions,
  storeProductOptions,
  subscriptionOptionOptions,
} from './purchaseOptions'
import type { NitroConfiguredAdRewards } from '../specs/models/NitroConfiguredAdRewards'
import type { NitroPurchaseOptions } from '../specs/models/NitroPurchaseOptions'
import type { NitroStoreProduct } from '../specs/models/NitroStoreProduct'
import type { NitroStoreProductDiscount } from '../specs/models/NitroStoreProductDiscount'
import type {
  DebugEventListener,
  PurchasesConfiguration,
  SpendVirtualCurrenciesOptions,
  SyncAmazonPurchaseOptions,
  SyncPurchasesResult,
  TrackCustomPaywallImpressionOptions,
  TrackedEventListener,
} from './types'

let didInstallNativeListeners = false
let adTracker: PurchasesAdTracker | undefined

function purchase(options: NitroPurchaseOptions): Promise<MakePurchaseResult> {
  throwIfNotConfigured()
  return nativeCall(
    (onSuccess, onError) => NativePurchases.purchase(options, onSuccess, onError),
    toMakePurchaseResult,
  )
}

function setReservedAttribute(attribute: ReservedAttribute, value: string | null): void {
  throwIfNotConfigured()
  NativePurchases.setReservedAttribute(attribute, value ?? undefined)
}

function isPurchasesAreCompletedByMyApp(
  value: PurchasesAreCompletedBy,
): value is PurchasesAreCompletedByMyApp {
  return (
    typeof value === 'object' &&
    value !== null &&
    value.type === PURCHASES_ARE_COMPLETED_BY_TYPE.MY_APP
  )
}

function logToConsole(logLevel: LOG_LEVEL, message: string): void {
  const line = `[RevenueCat] ${message}`
  switch (logLevel) {
    case LOG_LEVEL.DEBUG:
      console.debug(line)
      break
    case LOG_LEVEL.INFO:
      console.info(line)
      break
    case LOG_LEVEL.WARN:
      console.warn(line)
      break
    case LOG_LEVEL.ERROR:
      console.error(line)
      break
    default:
      console.log(line)
  }
}

/**
 * The RevenueCat SDK: configuration, customers, offerings, purchases and attribution.
 *
 * Its API matches `react-native-purchases`. Call {@link Purchases.configure} once, as early as possible, before any
 * other method. Methods that need a configured SDK throw {@link UninitializedPurchasesError} before that, and
 * methods for one platform throw {@link UnsupportedPlatformError} on the other.
 */
// oxlint-disable-next-line typescript/no-extraneous-class -- keeps react-native-purchases' static `Purchases` API
export class Purchases {
  static PURCHASE_TYPE = PURCHASE_TYPE
  static PRODUCT_CATEGORY = PRODUCT_CATEGORY
  static BILLING_FEATURE = BILLING_FEATURE
  static REFUND_REQUEST_STATUS = REFUND_REQUEST_STATUS
  static PRORATION_MODE = PRORATION_MODE
  static STORE_REPLACEMENT_MODE = STORE_REPLACEMENT_MODE
  static PACKAGE_TYPE = PACKAGE_TYPE
  static BILLING_PLAN_TYPE = BILLING_PLAN_TYPE
  static INTRO_ELIGIBILITY_STATUS = INTRO_ELIGIBILITY_STATUS
  static PURCHASES_ERROR_CODE = PURCHASES_ERROR_CODE
  static LOG_LEVEL = LOG_LEVEL
  static IN_APP_MESSAGE_TYPE = IN_APP_MESSAGE_TYPE
  static ENTITLEMENT_VERIFICATION_MODE = ENTITLEMENT_VERIFICATION_MODE
  static DEVICE_IDENTIFIER_COLLECTION_MODE = DEVICE_IDENTIFIER_COLLECTION_MODE
  static VERIFICATION_RESULT = VERIFICATION_RESULT
  static STOREKIT_VERSION = STOREKIT_VERSION
  static IDENTITY_SOURCE = IDENTITY_SOURCE
  static PURCHASES_ARE_COMPLETED_BY_TYPE = PURCHASES_ARE_COMPLETED_BY_TYPE
  static UninitializedPurchasesError = UninitializedPurchasesError
  static UnsupportedPlatformError = UnsupportedPlatformError

  // MARK: Configuration

  /**
   * Configures the shared SDK instance. Call it once, as early as possible.
   *
   * Without `apiKey`, it reads the key from the app's `.env` files: see {@link PurchasesConfiguration.apiKey}.
   * Without a custom handler from {@link Purchases.setLogHandler}, SDK logs go to the console.
   */
  static configure(configuration: PurchasesConfiguration = {}): void {
    const {
      apiKey = envApiKey(),
      appUserID,
      purchasesAreCompletedBy = PURCHASES_ARE_COMPLETED_BY_TYPE.REVENUECAT,
      storeKitVersion = STOREKIT_VERSION.DEFAULT,
      dangerousSettings,
      iamEnabled = false,
    } = configuration
    if (apiKey === undefined) {
      throw new Error(
        'Missing API key. Pass configure({apiKey: "key"}) or set NITRO_PUBLIC_REVENUECAT_IOS_API_KEY / NITRO_PUBLIC_REVENUECAT_ANDROID_API_KEY in the app\'s .env file.',
      )
    }
    if (typeof apiKey !== 'string') {
      throw new Error(
        'Invalid API key. It must be called with an Object: configure({apiKey: "key"})',
      )
    }
    if (appUserID != null && typeof appUserID !== 'string') {
      throw new Error('appUserID needs to be a string')
    }
    if (!hasLogHandler()) {
      setLogHandler(logToConsole)
    }

    let purchasesAreCompletedByType = PURCHASES_ARE_COMPLETED_BY_TYPE.REVENUECAT
    let storeKitVersionToUse = storeKitVersion
    if (isPurchasesAreCompletedByMyApp(purchasesAreCompletedBy)) {
      purchasesAreCompletedByType = PURCHASES_ARE_COMPLETED_BY_TYPE.MY_APP
      storeKitVersionToUse = purchasesAreCompletedBy.storeKitVersion
      if (
        storeKitVersion !== STOREKIT_VERSION.DEFAULT &&
        storeKitVersionToUse !== storeKitVersion
      ) {
        console.warn(
          "Warning: The storeKitVersion in purchasesAreCompletedBy does not match the function's storeKitVersion " +
            'parameter. We will use the value found in purchasesAreCompletedBy.',
        )
      }
      if (storeKitVersionToUse === STOREKIT_VERSION.DEFAULT) {
        console.warn(
          "Warning: You should provide the specific StoreKit version you're using in your implementation when " +
            'configuring PURCHASES_ARE_COMPLETED_BY_TYPE.MY_APP, and not rely on the DEFAULT.',
        )
      }
    }
    if (dangerousSettings?.forceAllowTestStoreInReleaseBuilds) {
      console.warn(
        'Warning: dangerousSettings.forceAllowTestStoreInReleaseBuilds is enabled, so release builds configured ' +
          'with a Test Store API key will not crash. Never upload a build with this setting to the stores.',
      )
    }

    if (!didInstallNativeListeners) {
      installNativeListeners()
      didInstallNativeListeners = true
    }
    NativePurchases.configure({
      apiKey,
      appUserID: appUserID ?? undefined,
      purchasesAreCompletedBy: purchasesAreCompletedByType,
      storeKitVersion: storeKitVersionToUse,
      iamEnabled,
      userDefaultsSuiteName: configuration.userDefaultsSuiteName,
      shouldShowInAppMessagesAutomatically: configuration.shouldShowInAppMessagesAutomatically,
      entitlementVerificationMode: configuration.entitlementVerificationMode,
      pendingTransactionsForPrepaidPlansEnabled:
        configuration.pendingTransactionsForPrepaidPlansEnabled,
      diagnosticsEnabled: configuration.diagnosticsEnabled,
      adTrackingEnabled: configuration.adTrackingEnabled,
      automaticDeviceIdentifierCollectionEnabled:
        configuration.automaticDeviceIdentifierCollectionEnabled,
      deviceIdentifierCollectionMode: configuration.deviceIdentifierCollectionMode,
      preferredUILocaleOverride: configuration.preferredUILocaleOverride,
      useExternalPurchaseCustomLinks: configuration.useExternalPurchaseCustomLinks,
      enableExternalPurchasesInSimulator: configuration.enableExternalPurchasesInSimulator,
      keychainAccessGroup: configuration.keychainAccessGroup,
      forceAllowTestStoreInReleaseBuilds: dangerousSettings?.forceAllowTestStoreInReleaseBuilds,
      store: configuration.useAmazon ? 'AMAZON' : configuration.store,
      galaxyBillingMode: configuration.galaxyBillingMode,
    })
    if (iamEnabled) {
      installAuthenticationListener()
    }
  }

  /** Whether {@link Purchases.configure} has run. */
  static isConfigured(): Promise<boolean> {
    return promised(() => NativePurchases.isConfigured())
  }

  /** @deprecated Configure the behavior through the RevenueCat dashboard instead. */
  static setAllowSharingStoreAccount(allowSharing: boolean): Promise<void> {
    return promised(() => {
      throwIfNotConfigured()
      NativePurchases.setAllowSharingStoreAccount(allowSharing)
    })
  }

  /** iOS only. Simulates Ask to Buy in the sandbox. Has no effect on Android. */
  static setSimulatesAskToBuyInSandbox(simulatesAskToBuyInSandbox: boolean): Promise<void> {
    return promised(() => {
      if (Platform.OS === 'ios') {
        NativePurchases.setSimulatesAskToBuyInSandbox(simulatesAskToBuyInSandbox)
      }
    })
  }

  /** Changes who completes purchases after configuration. */
  static setPurchasesAreCompletedBy(
    purchasesAreCompletedBy: PURCHASES_ARE_COMPLETED_BY_TYPE,
  ): Promise<void> {
    return promised(() => {
      throwIfNotConfigured()
      NativePurchases.setPurchasesAreCompletedBy(purchasesAreCompletedBy)
    })
  }

  /** Routes the SDK's network requests through a proxy. Call it before {@link Purchases.configure}. */
  static setProxyURL(url: string): Promise<void> {
    return promised(() => {
      NativePurchases.setProxyURLString(url)
    })
  }

  /** Overrides the locale paywalls and Customer Center display. `null` restores the device locale. */
  static overridePreferredLocale(locale: string | null): Promise<void> {
    return promised(() => {
      throwIfNotConfigured()
      NativePurchases.overridePreferredLocale(locale ?? undefined)
    })
  }

  // MARK: Logging and listeners

  /** @deprecated Use {@link Purchases.setLogLevel} instead. */
  static setDebugLogsEnabled(enabled: boolean): Promise<void> {
    return promised(() => {
      NativePurchases.setLogLevel(enabled ? 'DEBUG' : 'INFO')
    })
  }

  /** Sets the minimum level of the SDK's logs. */
  static setLogLevel(level: LOG_LEVEL): Promise<void> {
    return promised(() => {
      NativePurchases.setLogLevel(level)
    })
  }

  /** Receives the SDK's logs instead of the console. */
  static setLogHandler(logHandler: LogHandler): void {
    setLogHandler(logHandler)
  }

  /** Calls `listener` with the latest `CustomerInfo` whenever it changes. */
  static addCustomerInfoUpdateListener(listener: CustomerInfoUpdateListener): void {
    customerInfoUpdateListeners.add(listener, 'addCustomerInfoUpdateListener')
  }

  /** Removes a listener added with {@link Purchases.addCustomerInfoUpdateListener}. Returns whether it was added. */
  static removeCustomerInfoUpdateListener(listener: CustomerInfoUpdateListener): boolean {
    return customerInfoUpdateListeners.remove(listener)
  }

  /**
   * iOS only. Calls `listener` when the user starts a purchase promoted on the App Store. Call the deferred purchase
   * it receives to continue the purchase, now or later.
   */
  static addShouldPurchasePromoProductListener(listener: ShouldPurchasePromoProductListener): void {
    shouldPurchasePromoProductListeners.add(listener, 'addShouldPurchasePromoProductListener')
  }

  /** Removes a listener added with {@link Purchases.addShouldPurchasePromoProductListener}. */
  static removeShouldPurchasePromoProductListener(
    listener: ShouldPurchasePromoProductListener,
  ): boolean {
    return shouldPurchasePromoProductListeners.remove(listener)
  }

  /** Calls `listener` for each event the SDK tracks, such as paywall impressions. */
  static addTrackedEventListener(listener: TrackedEventListener): Promise<void> {
    return promised(() => {
      throwIfNotConfigured()
      const isFirstListener = trackedEventListeners.isEmpty
      trackedEventListeners.add(listener, 'addTrackedEventListener')
      if (isFirstListener) {
        installTrackedEventListener()
      }
    })
  }

  /** Removes a listener added with {@link Purchases.addTrackedEventListener}. */
  static removeTrackedEventListener(listener: TrackedEventListener): void {
    trackedEventListeners.remove(listener)
  }

  /** Android only. Calls `listener` for the SDK's internal debug events. Has no effect on iOS. */
  static addDebugEventListener(listener: DebugEventListener): Promise<void> {
    return promised(() => {
      throwIfNotConfigured()
      if (Platform.OS !== 'android') {
        return
      }
      const isFirstListener = debugEventListeners.isEmpty
      debugEventListeners.add(listener, 'addDebugEventListener')
      if (isFirstListener) {
        installDebugEventListener()
      }
    })
  }

  /** Removes a listener added with {@link Purchases.addDebugEventListener}. */
  static removeDebugEventListener(listener: DebugEventListener): void {
    debugEventListeners.remove(listener)
  }

  /** Experimental, with `iamEnabled`. Calls `listener` for authentication errors no call reported. */
  static addAuthenticationErrorListener(listener: AuthenticationErrorListener): void {
    authenticationErrorListeners.add(listener, 'addAuthenticationErrorListener')
  }

  /** Removes a listener added with {@link Purchases.addAuthenticationErrorListener}. */
  static removeAuthenticationErrorListener(listener: AuthenticationErrorListener): boolean {
    return authenticationErrorListeners.remove(listener)
  }

  /** Experimental, with `iamEnabled`. Calls `listener` whenever the access token changes. */
  static addAccessTokenUpdatedListener(listener: AccessTokenUpdatedListener): void {
    accessTokenUpdatedListeners.add(listener, 'addAccessTokenUpdatedListener')
  }

  /** Removes a listener added with {@link Purchases.addAccessTokenUpdatedListener}. */
  static removeAccessTokenUpdatedListener(listener: AccessTokenUpdatedListener): boolean {
    return accessTokenUpdatedListeners.remove(listener)
  }

  // MARK: Customer and identity

  /** The current app user ID. */
  static getAppUserID(): Promise<string> {
    return promised(() => {
      throwIfNotConfigured()
      return NativePurchases.getAppUserID()
    })
  }

  /** Whether the current user is anonymous. */
  static isAnonymous(): Promise<boolean> {
    return promised(() => {
      throwIfNotConfigured()
      return NativePurchases.isAnonymous()
    })
  }

  /** The current user's `CustomerInfo`, from the cache when it is fresh. */
  static async getCustomerInfo(): Promise<CustomerInfo> {
    throwIfNotConfigured()
    return nativeCall(
      (onSuccess, onError) => NativePurchases.getCustomerInfo(onSuccess, onError),
      toCustomerInfo,
    )
  }

  /** Identifies the user with `appUserID`, aliasing an anonymous user's purchases to it. */
  static async logIn(appUserID: string): Promise<LogInResult> {
    throwIfNotConfigured()
    if (typeof appUserID !== 'string') {
      throw new Error('appUserID needs to be a string')
    }
    return nativeCall(
      (onSuccess, onError) => NativePurchases.logIn(appUserID, onSuccess, onError),
      toLogInResult,
    )
  }

  /** Logs out the current user and continues with a new anonymous user. */
  static async logOut(): Promise<CustomerInfo> {
    throwIfNotConfigured()
    return nativeCall(
      (onSuccess, onError) => NativePurchases.logOut(onSuccess, onError),
      toCustomerInfo,
    )
  }

  /** Experimental, with `iamEnabled`. Logs in with an identity provider's credential. */
  static async logInWithIdentity(identity: IdentityCredential): Promise<CustomerInfo> {
    throwIfNotConfigured()
    if (typeof identity !== 'object' || identity === null) {
      throw new Error('identity needs to be an object')
    }
    const credential = { source: identity.source, token: identity.token, email: identity.email }
    return nativeCall(
      (onSuccess, onError) => NativePurchases.logInWithIdentity(credential, onSuccess, onError),
      toCustomerInfo,
    )
  }

  /** Experimental, with `iamEnabled`. The current access token, or `null`. */
  static getCurrentAccessToken(): Promise<string | null> {
    return promised(() => {
      throwIfNotConfigured()
      return NativePurchases.getCurrentAccessToken() ?? null
    })
  }

  /** Discards the cached `CustomerInfo`, so the next request fetches it. */
  static invalidateCustomerInfoCache(): Promise<void> {
    return promised(() => {
      throwIfNotConfigured()
      NativePurchases.invalidateCustomerInfoCache()
    })
  }

  /** The store's country, or `null` when it is unknown. */
  static async getStorefront(): Promise<Storefront | null> {
    throwIfNotConfigured()
    const storefront = await NativePurchases.getStorefront()
    return storefront === undefined ? null : toStorefront(storefront)
  }

  // MARK: Offerings and products

  /** The offerings configured in the RevenueCat dashboard. */
  static async getOfferings(): Promise<PurchasesOfferings> {
    throwIfNotConfigured()
    return nativeCall(
      (onSuccess, onError) => NativePurchases.getOfferings(onSuccess, onError),
      toOfferings,
    )
  }

  /** The offering for a placement, or `null` when none applies. */
  static async getCurrentOfferingForPlacement(
    placementIdentifier: string,
  ): Promise<PurchasesOffering | null> {
    throwIfNotConfigured()
    const offering = await NativePurchases.getCurrentOfferingForPlacement(placementIdentifier)
    return offering === undefined ? null : toOffering(offering)
  }

  /** Sends pending attributes, then fetches offerings again if they could depend on them. */
  static async syncAttributesAndOfferingsIfNeeded(): Promise<PurchasesOfferings> {
    throwIfNotConfigured()
    return nativeCall(
      (onSuccess, onError) =>
        NativePurchases.syncAttributesAndOfferingsIfNeeded(onSuccess, onError),
      toOfferings,
    )
  }

  /** Sets Appstack attribution parameters and returns the offerings they select. */
  static async setAppstackAttributionParams(
    data: Record<string, unknown>,
  ): Promise<PurchasesOfferings> {
    throwIfNotConfigured()
    const params = toJSONRecord(data)
    return nativeCall(
      (onSuccess, onError) =>
        NativePurchases.setAppstackAttributionParams(params, onSuccess, onError),
      toOfferings,
    )
  }

  /** The store products for `productIdentifiers`. On Android, `type` selects subscriptions or one-time products. */
  static async getProducts(
    productIdentifiers: string[],
    type: PURCHASE_TYPE | PRODUCT_CATEGORY = PRODUCT_CATEGORY.SUBSCRIPTION,
  ): Promise<PurchasesStoreProduct[]> {
    throwIfNotConfigured()
    return nativeCall(
      (onSuccess, onError) =>
        NativePurchases.getProducts(productIdentifiers, type, onSuccess, onError),
      (products: NitroStoreProduct[]) => products.map(toStoreProduct),
    )
  }

  /** Whether the user is eligible for each product's free trial or introductory price. */
  static async checkTrialOrIntroductoryPriceEligibility(
    productIdentifiers: string[],
  ): Promise<{ [productId: string]: IntroEligibility }> {
    throwIfNotConfigured()
    const eligibilities =
      await NativePurchases.checkTrialOrIntroductoryPriceEligibility(productIdentifiers)
    const result: { [productId: string]: IntroEligibility } = {}
    for (const [productId, eligibility] of Object.entries(eligibilities)) {
      result[productId] = toIntroEligibility(eligibility)
    }
    return result
  }

  /** iOS only. Signs a promotional offer for `product`. Resolves `undefined` on Android. */
  static async getPromotionalOffer(
    product: PurchasesStoreProduct,
    discount: PurchasesStoreProductDiscount,
  ): Promise<PurchasesPromotionalOffer | undefined> {
    throwIfNotConfigured()
    if (Platform.OS === 'android') {
      return undefined
    }
    if (discount == null) {
      throw new Error('A discount is required')
    }
    return nativeCall(
      (onSuccess, onError) =>
        NativePurchases.getPromotionalOffer(
          product.identifier,
          discount.identifier,
          onSuccess,
          onError,
        ),
      toPromotionalOffer,
    )
  }

  /** iOS 18 or later only. The win-back offers the user is eligible for. Resolves `undefined` on Android. */
  static async getEligibleWinBackOffersForProduct(
    product: PurchasesStoreProduct,
  ): Promise<PurchasesWinBackOffer[] | undefined> {
    throwIfNotConfigured()
    if (Platform.OS === 'android') {
      return undefined
    }
    return nativeCall(
      (onSuccess, onError) =>
        NativePurchases.getEligibleWinBackOffers(product.identifier, onSuccess, onError),
      (offers: NitroStoreProductDiscount[]) => offers.map(toWinBackOffer),
    )
  }

  /** iOS 18 or later only. The win-back offers for a package's product. Resolves `undefined` on Android. */
  static async getEligibleWinBackOffersForPackage(
    aPackage: PurchasesPackage,
  ): Promise<PurchasesWinBackOffer[] | undefined> {
    return Purchases.getEligibleWinBackOffersForProduct(aPackage.product)
  }

  // MARK: Purchases

  /** Purchases a package, product or subscription option with every option in one object. */
  static async purchase(params: PurchaseParams): Promise<MakePurchaseResult> {
    return purchase(purchaseParamsOptions(params))
  }

  /** @deprecated Use {@link Purchases.purchaseStoreProduct} with a product from {@link Purchases.getProducts}. */
  static async purchaseProduct(
    productIdentifier: string,
    upgradeInfo?: UpgradeInfo | null,
    type: PURCHASE_TYPE = PURCHASE_TYPE.SUBS,
  ): Promise<MakePurchaseResult> {
    return purchase({ productIdentifier, type, ...productChangeOptions(upgradeInfo) })
  }

  /** Purchases a store product. On Android, `productChangeInfo` upgrades or downgrades a subscription. */
  static async purchaseStoreProduct(
    product: PurchasesStoreProduct,
    productChangeInfo?: GoogleProductChangeInfo | StoreProductChangeInfo | null,
    googleIsPersonalizedPrice?: boolean | null,
  ): Promise<MakePurchaseResult> {
    return purchase({
      ...storeProductOptions(product),
      ...productChangeOptions(productChangeInfo),
      googleIsPersonalizedPrice: googleIsPersonalizedPrice ?? undefined,
    })
  }

  /** iOS only. Purchases a product with a promotional offer from {@link Purchases.getPromotionalOffer}. */
  static async purchaseDiscountedProduct(
    product: PurchasesStoreProduct,
    discount: PurchasesPromotionalOffer,
  ): Promise<MakePurchaseResult> {
    if (discount == null) {
      throw new Error('A discount is required')
    }
    return purchase({
      ...storeProductOptions(product),
      signedDiscountTimestamp: String(discount.timestamp),
    })
  }

  /** Purchases a package from an offering. On Android, `productChangeInfo` upgrades or downgrades a subscription. */
  static async purchasePackage(
    aPackage: PurchasesPackage,
    upgradeInfo?: UpgradeInfo | null,
    productChangeInfo?: GoogleProductChangeInfo | StoreProductChangeInfo | null,
    googleIsPersonalizedPrice?: boolean | null,
  ): Promise<MakePurchaseResult> {
    return purchase({
      ...packageOptions(aPackage),
      ...productChangeOptions(productChangeInfo ?? upgradeInfo),
      googleIsPersonalizedPrice: googleIsPersonalizedPrice ?? undefined,
    })
  }

  /** iOS only. Purchases a package with a promotional offer from {@link Purchases.getPromotionalOffer}. */
  static async purchaseDiscountedPackage(
    aPackage: PurchasesPackage,
    discount: PurchasesPromotionalOffer,
  ): Promise<MakePurchaseResult> {
    if (discount == null) {
      throw new Error('A discount is required')
    }
    return purchase({
      ...packageOptions(aPackage),
      signedDiscountTimestamp: String(discount.timestamp),
    })
  }

  /** Android only. Purchases a Google Play subscription option, such as a specific base plan or offer. */
  static async purchaseSubscriptionOption(
    subscriptionOption: SubscriptionOption,
    productChangeInfo?: GoogleProductChangeInfo | StoreProductChangeInfo | null,
    googleIsPersonalizedPrice?: boolean,
  ): Promise<MakePurchaseResult> {
    throwUnlessPlatform('android')
    return purchase({
      ...subscriptionOptionOptions(subscriptionOption),
      ...productChangeOptions(productChangeInfo),
      googleIsPersonalizedPrice,
    })
  }

  /** iOS 18 or later only. Purchases a product with a win-back offer. */
  static async purchaseProductWithWinBackOffer(
    product: PurchasesStoreProduct,
    winBackOffer: PurchasesWinBackOffer,
  ): Promise<MakePurchaseResult> {
    if (winBackOffer == null) {
      throw new Error('A win-back offer is required')
    }
    throwUnlessPlatform('ios')
    return purchase({
      productIdentifier: product.identifier,
      winBackOfferID: winBackOffer.identifier,
    })
  }

  /** iOS 18 or later only. Purchases a package with a win-back offer. */
  static async purchasePackageWithWinBackOffer(
    aPackage: PurchasesPackage,
    winBackOffer: PurchasesWinBackOffer,
  ): Promise<MakePurchaseResult> {
    if (winBackOffer == null) {
      throw new Error('A win-back offer is required')
    }
    throwUnlessPlatform('ios')
    return purchase({ ...packageOptions(aPackage), winBackOfferID: winBackOffer.identifier })
  }

  /** Restores the user's previous purchases. */
  static async restorePurchases(): Promise<CustomerInfo> {
    throwIfNotConfigured()
    return nativeCall(
      (onSuccess, onError) => NativePurchases.restorePurchases(onSuccess, onError),
      toCustomerInfo,
    )
  }

  /** Syncs purchases made outside RevenueCat, such as by your own purchase code. */
  static async syncPurchases(): Promise<void> {
    await Purchases.syncPurchasesForResult()
  }

  /** Like {@link Purchases.syncPurchases}, and resolves with the updated `CustomerInfo`. */
  static async syncPurchasesForResult(): Promise<SyncPurchasesResult> {
    throwIfNotConfigured()
    const customerInfo = await nativeCall(
      (onSuccess, onError) => NativePurchases.syncPurchases(onSuccess, onError),
      toCustomerInfo,
    )
    return { customerInfo }
  }

  /** Android only. Syncs an Amazon purchase made outside RevenueCat. */
  static syncAmazonPurchase(options: SyncAmazonPurchaseOptions): Promise<void> {
    return promised(() => {
      throwUnlessPlatform('android')
      throwIfNotConfigured()
      NativePurchases.syncAmazonPurchase({
        productID: options.productID,
        receiptID: options.receiptID,
        amazonUserID: options.amazonUserID,
        isoCurrencyCode: options.isoCurrencyCode ?? undefined,
        price: options.price ?? undefined,
        purchaseTime: options.purchaseTime,
      })
    })
  }

  /** @deprecated Use {@link Purchases.syncAmazonPurchase} instead. */
  static async syncObserverModeAmazonPurchase(
    productID: string,
    receiptID: string,
    amazonUserID: string,
    isoCurrencyCode?: string | null,
    price?: number | null,
  ): Promise<void> {
    return Purchases.syncAmazonPurchase({
      productID,
      receiptID,
      amazonUserID,
      isoCurrencyCode,
      price,
      purchaseTime: 0,
    })
  }

  /** iOS 15 or later only, with purchases completed by your app. Records a StoreKit 2 purchase you made. */
  static async recordPurchase(productID: string): Promise<PurchasesStoreTransaction> {
    throwUnlessPlatform('ios')
    throwIfNotConfigured()
    return nativeCall(
      (onSuccess, onError) => NativePurchases.recordPurchase(productID, onSuccess, onError),
      toStoreTransaction,
    )
  }

  /** Whether the device can make payments, optionally with each of `features` on Android. */
  static async canMakePayments(features: BILLING_FEATURE[] = []): Promise<boolean> {
    return nativeCall<boolean>((onSuccess, onError) =>
      NativePurchases.canMakePayments(features, onSuccess, onError),
    )
  }

  /** iOS only. Collects the AdServices attribution token. Has no effect on Android. */
  static enableAdServicesAttributionTokenCollection(): Promise<void> {
    return promised(() => {
      if (Platform.OS === 'ios') {
        throwIfNotConfigured()
        NativePurchases.enableAdServicesAttributionTokenCollection()
      }
    })
  }

  /** iOS only. Presents the App Store's offer code redemption sheet. Has no effect on Android. */
  static presentCodeRedemptionSheet(): Promise<void> {
    return promised(() => {
      if (Platform.OS === 'ios') {
        throwIfNotConfigured()
        NativePurchases.presentCodeRedemptionSheet()
      }
    })
  }

  /** iOS 15 or later only. Starts a refund request for the active entitlement. */
  static async beginRefundRequestForActiveEntitlement(): Promise<REFUND_REQUEST_STATUS> {
    throwIfNotConfigured()
    throwUnlessPlatform('ios')
    return nativeCall<REFUND_REQUEST_STATUS>((onSuccess, onError) =>
      NativePurchases.beginRefundRequestForActiveEntitlement(onSuccess, onError),
    )
  }

  /** iOS 15 or later only. Starts a refund request for an entitlement. */
  static async beginRefundRequestForEntitlement(
    entitlementInfo: PurchasesEntitlementInfo,
  ): Promise<REFUND_REQUEST_STATUS> {
    throwIfNotConfigured()
    throwUnlessPlatform('ios')
    return nativeCall<REFUND_REQUEST_STATUS>((onSuccess, onError) =>
      NativePurchases.beginRefundRequestForEntitlement(
        entitlementInfo.identifier,
        onSuccess,
        onError,
      ),
    )
  }

  /** iOS 15 or later only. Starts a refund request for a product. */
  static async beginRefundRequestForProduct(
    storeProduct: PurchasesStoreProduct,
  ): Promise<REFUND_REQUEST_STATUS> {
    throwIfNotConfigured()
    throwUnlessPlatform('ios')
    return nativeCall<REFUND_REQUEST_STATUS>((onSuccess, onError) =>
      NativePurchases.beginRefundRequestForProduct(storeProduct.identifier, onSuccess, onError),
    )
  }

  /** iOS only. Presents the App Store's subscription management sheet. */
  static async showManageSubscriptions(): Promise<void> {
    throwIfNotConfigured()
    throwUnlessPlatform('ios')
    await nativeCall<void>((onSuccess, onError) =>
      NativePurchases.showManageSubscriptions(onSuccess, onError),
    )
  }

  /** Shows the store's pending in-app messages, such as billing issues. `messageTypes` limits the types. */
  static async showInAppMessages(messageTypes?: IN_APP_MESSAGE_TYPE[]): Promise<void> {
    throwIfNotConfigured()
    await NativePurchases.showInAppMessages(messageTypes)
  }

  /** A web purchase redemption for `urlString`, or `null` when it is not a redemption link. */
  static parseAsWebPurchaseRedemption(urlString: string): Promise<WebPurchaseRedemption | null> {
    return promised(() => {
      return NativePurchases.isWebPurchaseRedemptionURL(urlString)
        ? { redemptionLink: urlString }
        : null
    })
  }

  /** Redeems a web purchase for the current user. */
  static async redeemWebPurchase(
    webPurchaseRedemption: WebPurchaseRedemption,
  ): Promise<WebPurchaseRedemptionResult> {
    throwIfNotConfigured()
    return nativeCall(
      (onSuccess, onError) =>
        NativePurchases.redeemWebPurchase(webPurchaseRedemption.redemptionLink, onSuccess, onError),
      toWebPurchaseRedemptionResult,
    )
  }

  // MARK: Virtual currencies

  /** The user's virtual currency balances. */
  static async getVirtualCurrencies(): Promise<PurchasesVirtualCurrencies> {
    throwIfNotConfigured()
    return nativeCall(
      (onSuccess, onError) => NativePurchases.getVirtualCurrencies(onSuccess, onError),
      toVirtualCurrencies,
    )
  }

  /** The cached virtual currency balances, or `null` when none are cached. */
  static getCachedVirtualCurrencies(): Promise<PurchasesVirtualCurrencies | null> {
    return promised(() => {
      throwIfNotConfigured()
      const virtualCurrencies = NativePurchases.getCachedVirtualCurrencies()
      return virtualCurrencies === undefined ? null : toVirtualCurrencies(virtualCurrencies)
    })
  }

  /** Discards the cached virtual currency balances. */
  static invalidateVirtualCurrenciesCache(): Promise<void> {
    return promised(() => {
      throwIfNotConfigured()
      NativePurchases.invalidateVirtualCurrenciesCache()
    })
  }

  /** Spends virtual currency balances and resolves with the updated balances. */
  static async spendVirtualCurrencies(
    options: SpendVirtualCurrenciesOptions,
  ): Promise<PurchasesVirtualCurrencies> {
    throwIfNotConfigured()
    return nativeCall(
      (onSuccess, onError) =>
        NativePurchases.spendVirtualCurrencies(
          options.amounts,
          options.reference ?? undefined,
          onSuccess,
          onError,
        ),
      toVirtualCurrencies,
    )
  }

  // MARK: Customer attributes

  /** Sets custom attributes. A `null` value deletes its attribute. */
  static setAttributes(attributes: { [key: string]: string | null }): Promise<void> {
    return promised(() => {
      throwIfNotConfigured()
      const values: Record<string, string | undefined> = {}
      for (const [key, value] of Object.entries(attributes)) {
        values[key] = value ?? undefined
      }
      NativePurchases.setAttributes(values)
    })
  }

  /** The current user's attributes. */
  static getAttributesForCurrentUser(): Promise<CustomerAttribute[]> {
    return promised(() => {
      throwIfNotConfigured()
      return NativePurchases.getAttributesForCurrentUser().map(toCustomerAttribute)
    })
  }

  static setEmail(email: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('email', email)
    })
  }

  static setPhoneNumber(phoneNumber: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('phoneNumber', phoneNumber)
    })
  }

  static setDisplayName(displayName: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('displayName', displayName)
    })
  }

  static setPushToken(pushToken: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('pushToken', pushToken)
    })
  }

  /** Collects the device identifiers integrations use, such as the IDFV or Android ID. */
  static collectDeviceIdentifiers(): Promise<void> {
    return promised(() => {
      throwIfNotConfigured()
      NativePurchases.collectDeviceIdentifiers()
    })
  }

  static setAdjustID(adjustID: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('adjustID', adjustID)
    })
  }

  static setAppsflyerID(appsflyerID: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('appsflyerID', appsflyerID)
    })
  }

  static setFBAnonymousID(fbAnonymousID: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('fbAnonymousID', fbAnonymousID)
    })
  }

  static setMparticleID(mparticleID: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('mparticleID', mparticleID)
    })
  }

  static setCleverTapID(cleverTapID: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('cleverTapID', cleverTapID)
    })
  }

  static setMixpanelDistinctID(mixpanelDistinctID: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('mixpanelDistinctID', mixpanelDistinctID)
    })
  }

  static setFirebaseAppInstanceID(firebaseAppInstanceID: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('firebaseAppInstanceID', firebaseAppInstanceID)
    })
  }

  static setTenjinAnalyticsInstallationID(
    tenjinAnalyticsInstallationID: string | null,
  ): Promise<void> {
    return promised(() => {
      setReservedAttribute('tenjinAnalyticsInstallationID', tenjinAnalyticsInstallationID)
    })
  }

  static setKochavaDeviceID(kochavaDeviceID: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('kochavaDeviceID', kochavaDeviceID)
    })
  }

  static setSingularDeviceID(singularDeviceID: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('singularDeviceID', singularDeviceID)
    })
  }

  static setOnesignalID(onesignalID: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('onesignalID', onesignalID)
    })
  }

  static setOnesignalUserID(onesignalUserID: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('onesignalUserID', onesignalUserID)
    })
  }

  static setAirshipChannelID(airshipChannelID: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('airshipChannelID', airshipChannelID)
    })
  }

  static setPostHogUserID(postHogUserID: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('postHogUserID', postHogUserID)
    })
  }

  static setAirbridgeDeviceID(airbridgeDeviceID: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('airbridgeDeviceID', airbridgeDeviceID)
    })
  }

  static setMediaSource(mediaSource: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('mediaSource', mediaSource)
    })
  }

  static setCampaign(campaign: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('campaign', campaign)
    })
  }

  static setAdGroup(adGroup: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('adGroup', adGroup)
    })
  }

  static setAd(ad: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('ad', ad)
    })
  }

  static setKeyword(keyword: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('keyword', keyword)
    })
  }

  static setCreative(creative: string | null): Promise<void> {
    return promised(() => {
      setReservedAttribute('creative', creative)
    })
  }

  /** Forwards AppsFlyer conversion data. Only data whose `status` is `success` is sent. */
  static setAppsFlyerConversionData(conversionData: {
    status: string
    data: { [key: string]: unknown }
  }): Promise<void> {
    return promised(() => {
      throwIfNotConfigured()
      if (conversionData?.status !== 'success') {
        console.warn(
          `[RevenueCat] Ignoring AppsFlyer conversion data with status "${conversionData?.status}". ` +
            'Conversion data is only forwarded when status is "success".',
        )
        return
      }
      NativePurchases.setAppsFlyerConversionData(toJSONRecord(conversionData.data ?? {}))
    })
  }

  // MARK: Ads and paywall analytics

  /** Reports ad events, for ad revenue in RevenueCat's charts. */
  static get adTracker(): PurchasesAdTracker {
    if (adTracker === undefined) {
      adTracker = new PurchasesAdTracker()
    }
    return adTracker
  }

  /** Reports that your own paywall was shown. */
  static trackCustomPaywallImpression(params?: TrackCustomPaywallImpressionOptions): Promise<void> {
    return promised(() => {
      throwIfNotConfigured()
      const options = params ?? {}
      NativePurchases.trackCustomPaywallImpression({
        paywallId: options.paywallId ?? undefined,
        offeringId: options.offering?.identifier ?? options.offeringId ?? undefined,
        presentedOfferingContext: toNitroPresentedOfferingContext(
          options.offering?.availablePackages?.[0]?.presentedOfferingContext,
        ),
      })
    })
  }

  /** The rewards configured for a rewarded ad unit, or `null`. */
  static async getAdRewards(adUnitId: string): Promise<ConfiguredAdRewards | null> {
    throwIfNotConfigured()
    return nativeCall(
      (onSuccess, onError) => NativePurchases.getAdRewards(adUnitId, onSuccess, onError),
      (adRewards: NitroConfiguredAdRewards | undefined) =>
        adRewards === undefined ? null : toConfiguredAdRewards(adRewards),
    )
  }

  /** Creates the token a rewarded ad sends to its network for server-side reward verification. */
  static generateRewardVerificationToken(impressionId: string): Promise<RewardVerificationToken> {
    return promised(() => {
      throwIfNotConfigured()
      return toRewardVerificationToken(
        NativePurchases.generateRewardVerificationToken(impressionId),
      )
    })
  }

  /** Waits for RevenueCat to verify a rewarded ad's reward. */
  static async pollRewardVerification(
    clientTransactionId: string,
    trackingMetadata?: RewardedAdTrackingMetadata,
  ): Promise<RewardVerificationResult> {
    throwIfNotConfigured()
    const metadata =
      trackingMetadata === undefined ? undefined : toNitroAdImpressionData(trackingMetadata)
    return nativeCall(
      (onSuccess, onError) =>
        NativePurchases.pollRewardVerification(clientTransactionId, metadata, onSuccess, onError),
      toRewardVerificationResult,
    )
  }
}
