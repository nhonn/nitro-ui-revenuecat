package com.margelo.nitro.nitrouirevenuecat

import androidx.annotation.Keep
import com.facebook.proguard.annotations.DoNotStrip
import com.margelo.nitro.core.AnyJSON
import com.margelo.nitro.core.Callback
import com.margelo.nitro.core.Promise
import com.margelo.nitro.core.callAndForget
import com.margelo.nitro.renderer.AndroidHost
import com.revenuecat.purchases.DangerousSettings
import com.revenuecat.purchases.Purchases
import com.revenuecat.purchases.common.PlatformInfo
import com.revenuecat.purchases.hybridcommon.ErrorContainer
import com.revenuecat.purchases.hybridcommon.OnResultAny
import com.revenuecat.purchases.hybridcommon.OnResultList
import com.revenuecat.purchases.models.InAppMessageType
import com.revenuecat.purchases.hybridcommon.canMakePayments as commonCanMakePayments
import com.revenuecat.purchases.hybridcommon.checkTrialOrIntroductoryPriceEligibility as commonCheckTrialOrIntroductoryPriceEligibility
import com.revenuecat.purchases.hybridcommon.collectDeviceIdentifiers as commonCollectDeviceIdentifiers
import com.revenuecat.purchases.hybridcommon.configure as commonConfigure
import com.revenuecat.purchases.hybridcommon.generateRewardVerificationToken as commonGenerateRewardVerificationToken
import com.revenuecat.purchases.hybridcommon.getAdRewards as commonGetAdRewards
import com.revenuecat.purchases.hybridcommon.getAppUserID as commonGetAppUserID
import com.revenuecat.purchases.hybridcommon.getAttributesForCurrentUser as commonGetAttributesForCurrentUser
import com.revenuecat.purchases.hybridcommon.getCachedVirtualCurrencies as commonGetCachedVirtualCurrencies
import com.revenuecat.purchases.hybridcommon.getCurrentAccessToken as commonGetCurrentAccessToken
import com.revenuecat.purchases.hybridcommon.getCurrentOfferingForPlacement as commonGetCurrentOfferingForPlacement
import com.revenuecat.purchases.hybridcommon.getCustomerInfo as commonGetCustomerInfo
import com.revenuecat.purchases.hybridcommon.getOfferings as commonGetOfferings
import com.revenuecat.purchases.hybridcommon.getProductInfo as commonGetProductInfo
import com.revenuecat.purchases.hybridcommon.getProxyURLString as commonGetProxyURLString
import com.revenuecat.purchases.hybridcommon.getStorefront as commonGetStorefront
import com.revenuecat.purchases.hybridcommon.getVirtualCurrencies as commonGetVirtualCurrencies
import com.revenuecat.purchases.hybridcommon.invalidateCustomerInfoCache as commonInvalidateCustomerInfoCache
import com.revenuecat.purchases.hybridcommon.invalidateVirtualCurrenciesCache as commonInvalidateVirtualCurrenciesCache
import com.revenuecat.purchases.hybridcommon.isAdTrackingEnabled as commonIsAdTrackingEnabled
import com.revenuecat.purchases.hybridcommon.isAnonymous as commonIsAnonymous
import com.revenuecat.purchases.hybridcommon.isWebPurchaseRedemptionURL as commonIsWebPurchaseRedemptionURL
import com.revenuecat.purchases.hybridcommon.logIn as commonLogIn
import com.revenuecat.purchases.hybridcommon.logInWithIdentity as commonLogInWithIdentity
import com.revenuecat.purchases.hybridcommon.logOut as commonLogOut
import com.revenuecat.purchases.hybridcommon.overridePreferredLocale as commonOverridePreferredLocale
import com.revenuecat.purchases.hybridcommon.pollRewardVerification as commonPollRewardVerification
import com.revenuecat.purchases.hybridcommon.purchase as commonPurchase
import com.revenuecat.purchases.hybridcommon.redeemWebPurchase as commonRedeemWebPurchase
import com.revenuecat.purchases.hybridcommon.restorePurchases as commonRestorePurchases
import com.revenuecat.purchases.hybridcommon.setAllowSharingAppStoreAccount as commonSetAllowSharingAppStoreAccount
import com.revenuecat.purchases.hybridcommon.setAppsFlyerConversionData as commonSetAppsFlyerConversionData
import com.revenuecat.purchases.hybridcommon.setAppstackAttributionParams as commonSetAppstackAttributionParams
import com.revenuecat.purchases.hybridcommon.setAttributes as commonSetAttributes
import com.revenuecat.purchases.hybridcommon.setAuthenticationListener as commonSetAuthenticationListener
import com.revenuecat.purchases.hybridcommon.setDebugEventListener as commonSetDebugEventListener
import com.revenuecat.purchases.hybridcommon.setLogHandler as commonSetLogHandler
import com.revenuecat.purchases.hybridcommon.setLogLevel as commonSetLogLevel
import com.revenuecat.purchases.hybridcommon.setProxyURLString as commonSetProxyURLString
import com.revenuecat.purchases.hybridcommon.setPurchasesAreCompletedBy as commonSetPurchasesAreCompletedBy
import com.revenuecat.purchases.hybridcommon.setTrackedEventListener as commonSetTrackedEventListener
import com.revenuecat.purchases.hybridcommon.showInAppMessagesIfNeeded as commonShowInAppMessagesIfNeeded
import com.revenuecat.purchases.hybridcommon.spendVirtualCurrencies as commonSpendVirtualCurrencies
import com.revenuecat.purchases.hybridcommon.syncAttributesAndOfferingsIfNeeded as commonSyncAttributesAndOfferingsIfNeeded
import com.revenuecat.purchases.hybridcommon.syncPurchases as commonSyncPurchases
import com.revenuecat.purchases.hybridcommon.trackCustomPaywallImpression as commonTrackCustomPaywallImpression

@Keep
@DoNotStrip
class HybridNativePurchases : HybridNativePurchasesSpec() {
  @Suppress("TooManyFunctions")
  companion object : HybridNativePurchasesSpec.Companion {
    // MARK: Configuration

    override fun configure(configuration: AnyJSON) {
      val setup = PurchasesSetup(requireNotNull(configuration.toMap()) { "configure requires an object." })
      val dangerousSettings =
        if (setup.forceAllowTestStoreInReleaseBuilds) {
          DangerousSettings(autoSyncPurchases = true).also { it.forceAllowTestStoreInReleaseBuilds() }
        } else {
          DangerousSettings(autoSyncPurchases = true)
        }
      commonConfigure(
        context = AndroidHost.context.applicationContext,
        apiKey = setup.apiKey,
        appUserID = setup.appUserID,
        purchasesAreCompletedBy = setup.purchasesAreCompletedBy,
        platformInfo = PlatformInfo(PluginInfo.FLAVOR, PluginInfo.VERSION),
        store = setup.store,
        dangerousSettings = dangerousSettings,
        shouldShowInAppMessagesAutomatically = setup.shouldShowInAppMessagesAutomatically,
        verificationMode = setup.entitlementVerificationMode,
        pendingTransactionsForPrepaidPlansEnabled = setup.pendingTransactionsForPrepaidPlansEnabled,
        diagnosticsEnabled = setup.diagnosticsEnabled,
        automaticDeviceIdentifierCollectionEnabled = setup.automaticDeviceIdentifierCollectionEnabled,
        preferredLocale = setup.preferredUILocaleOverride,
        galaxyBillingMode = setup.galaxyBillingMode,
        iamEnabled = setup.iamEnabled,
        deviceIdentifierCollectionMode = setup.deviceIdentifierCollectionMode,
        adTrackingEnabled = setup.adTrackingEnabled,
      )
      Purchases.sharedInstance.updatedCustomerInfoListener = CustomerInfoListenerBridge
    }

    override fun isConfigured(): Boolean = Purchases.isConfigured

    // Backs the deprecated `Purchases.setAllowSharingStoreAccount`.
    @Suppress("DEPRECATION")
    override fun setAllowSharingStoreAccount(allowSharing: Boolean) = commonSetAllowSharingAppStoreAccount(allowSharing)

    override fun setSimulatesAskToBuyInSandbox(simulatesAskToBuyInSandbox: Boolean) {
      // Ask to Buy is an App Store feature.
    }

    override fun setPurchasesAreCompletedBy(purchasesAreCompletedBy: String) =
      commonSetPurchasesAreCompletedBy(purchasesAreCompletedBy)

    override fun setProxyURLString(url: String?) = commonSetProxyURLString(url)

    override fun getProxyURLString(): String? = commonGetProxyURLString()

    override fun overridePreferredLocale(locale: String?) = commonOverridePreferredLocale(locale)

    // MARK: Logging and listeners

    override fun setLogLevel(level: String) = commonSetLogLevel(level)

    override fun setLogHandler(handler: Callback<(log: AnyJSON) -> Unit>) =
      commonSetLogHandler { logDetails -> handler.callAndForget(AnyJSON.from(logDetails)) }

    override fun setCustomerInfoUpdateListener(listener: Callback<(customerInfo: AnyJSON) -> Unit>) {
      CustomerInfoListenerBridge.listener = listener
    }

    override fun setShouldPurchasePromoProductListener(listener: Callback<(callbackId: Double) -> Unit>) {
      // Promoted purchases are an App Store feature.
    }

    override fun setTrackedEventListener(listener: Callback<(event: AnyJSON) -> Unit>) =
      commonSetTrackedEventListener { event -> listener.callAndForget(AnyJSON.from(event)) }

    override fun setDebugEventListener(listener: Callback<(event: AnyJSON) -> Unit>) =
      commonSetDebugEventListener { event -> listener.callAndForget(AnyJSON.from(event)) }

    override fun setAuthenticationListener(
      onError: Callback<(error: AnyJSON) -> Unit>,
      onAccessTokenUpdated: Callback<(accessToken: String?) -> Unit>,
    ) = commonSetAuthenticationListener(
      onError = { error -> onError.callAndForget(AnyJSON.from(PurchasesResult.payload(error))) },
      onAccessTokenUpdated = { accessToken -> onAccessTokenUpdated.callAndForget(accessToken) },
    )

    // MARK: Customer and identity

    override fun getAppUserID(): String = commonGetAppUserID()

    override fun isAnonymous(): Boolean = commonIsAnonymous()

    override fun getCustomerInfo(): Promise<AnyJSON> {
      val (promise, onResult) = PurchasesResult.pending()
      commonGetCustomerInfo(onResult)
      return promise
    }

    override fun logIn(appUserID: String): Promise<AnyJSON> {
      val (promise, onResult) = PurchasesResult.pending()
      commonLogIn(appUserID, onResult)
      return promise
    }

    override fun logOut(): Promise<AnyJSON> {
      val (promise, onResult) = PurchasesResult.pending()
      commonLogOut(onResult)
      return promise
    }

    override fun logInWithIdentity(identity: AnyJSON): Promise<AnyJSON> {
      val (promise, onResult) = PurchasesResult.pending()
      commonLogInWithIdentity(identity.toMap(dropNulls = true).orEmpty(), onResult)
      return promise
    }

    override fun getCurrentAccessToken(): String? = commonGetCurrentAccessToken()

    override fun invalidateCustomerInfoCache() = commonInvalidateCustomerInfoCache()

    override fun getStorefront(): Promise<AnyJSON> {
      val promise = Promise<AnyJSON>()
      commonGetStorefront { storefront -> promise.resolve(PurchasesResult.success(storefront)) }
      return promise
    }

    // MARK: Offerings and products

    override fun getOfferings(): Promise<AnyJSON> {
      val (promise, onResult) = PurchasesResult.pending()
      commonGetOfferings(onResult)
      return promise
    }

    override fun getCurrentOfferingForPlacement(placementIdentifier: String): Promise<AnyJSON> {
      val (promise, onResult) = PurchasesResult.pendingNullable()
      commonGetCurrentOfferingForPlacement(placementIdentifier, onResult)
      return promise
    }

    override fun syncAttributesAndOfferingsIfNeeded(): Promise<AnyJSON> {
      val (promise, onResult) = PurchasesResult.pending()
      commonSyncAttributesAndOfferingsIfNeeded(onResult)
      return promise
    }

    @Suppress("UNCHECKED_CAST")
    override fun setAppstackAttributionParams(data: AnyJSON): Promise<AnyJSON> {
      val (promise, onResult) = PurchasesResult.pending()
      commonSetAppstackAttributionParams(data.toMap(dropNulls = true).orEmpty() as Map<String, Any>, onResult)
      return promise
    }

    override fun getProducts(productIdentifiers: Array<String>, type: String): Promise<AnyJSON> {
      val promise = Promise<AnyJSON>()
      commonGetProductInfo(
        productIdentifiers.toList(),
        type,
        object : OnResultList {
          override fun onReceived(map: List<Map<String, *>>) =
            promise.resolve(PurchasesResult.success(map))

          override fun onError(errorContainer: ErrorContainer) =
            promise.resolve(PurchasesResult.failure(errorContainer))
        },
      )
      return promise
    }

    override fun checkTrialOrIntroductoryPriceEligibility(productIdentifiers: Array<String>): Promise<AnyJSON> =
      PurchasesResult.resolved(
        PurchasesResult.success(commonCheckTrialOrIntroductoryPriceEligibility(productIdentifiers.toList())),
      )

    override fun getPromotionalOffer(productIdentifier: String, discountIdentifier: String): Promise<AnyJSON> =
      PurchasesResult.resolved(PurchasesResult.unsupported("Promotional offers are only available on iOS."))

    override fun getEligibleWinBackOffers(productIdentifier: String): Promise<AnyJSON> =
      PurchasesResult.resolved(PurchasesResult.unsupported("Win-back offers are only available on iOS."))

    // MARK: Purchases

    override fun purchase(options: AnyJSON): Promise<AnyJSON> {
      val (promise, onResult) = PurchasesResult.pending()
      commonPurchase(AndroidHost.activity, options.toMap(dropNulls = true).orEmpty(), onResult)
      return promise
    }

    override fun makeDeferredPurchase(callbackId: Double): Promise<AnyJSON> =
      PurchasesResult.resolved(PurchasesResult.unsupported("Promoted purchases are only available on iOS."))

    override fun restorePurchases(): Promise<AnyJSON> {
      val (promise, onResult) = PurchasesResult.pending()
      commonRestorePurchases(onResult)
      return promise
    }

    override fun syncPurchases(): Promise<AnyJSON> {
      val (promise, onResult) = PurchasesResult.pending()
      commonSyncPurchases(onResult)
      return promise
    }

    override fun syncAmazonPurchase(options: AnyJSON): Promise<AnyJSON> {
      val values = options.toMap(dropNulls = true).orEmpty()
      val productID = values["productID"] as? String
      val receiptID = values["receiptID"] as? String
      val amazonUserID = values["amazonUserID"] as? String
      val purchaseTime = (values["purchaseTime"] as? Number)?.toLong()
      require(productID != null && receiptID != null && amazonUserID != null && purchaseTime != null) {
        "syncAmazonPurchase requires productID, receiptID, amazonUserID and purchaseTime."
      }
      Purchases.sharedInstance.syncAmazonPurchase(
        productID,
        receiptID,
        amazonUserID,
        values["isoCurrencyCode"] as? String,
        (values["price"] as? Number)?.toDouble(),
        purchaseTime,
      )
      return PurchasesResult.resolved(PurchasesResult.success(null))
    }

    override fun recordPurchase(productIdentifier: String): Promise<AnyJSON> =
      PurchasesResult.resolved(PurchasesResult.unsupported("recordPurchase is only available on iOS."))

    override fun canMakePayments(features: DoubleArray): Promise<AnyJSON> {
      val promise = Promise<AnyJSON>()
      commonCanMakePayments(
        AndroidHost.context.applicationContext,
        features.map { it.toInt() },
        object : OnResultAny<Boolean> {
          override fun onReceived(result: Boolean) = promise.resolve(PurchasesResult.success(result))

          override fun onError(errorContainer: ErrorContainer?) =
            promise.resolve(
              errorContainer?.let(PurchasesResult::failure) ?: PurchasesResult.success(false),
            )
        },
      )
      return promise
    }

    override fun presentCodeRedemptionSheet() {
      // Offer code redemption is an App Store feature.
    }

    override fun enableAdServicesAttributionTokenCollection() {
      // AdServices is an Apple framework.
    }

    override fun beginRefundRequestForActiveEntitlement(): Promise<AnyJSON> = refundRequestUnsupported()

    override fun beginRefundRequestForEntitlement(entitlementIdentifier: String): Promise<AnyJSON> =
      refundRequestUnsupported()

    override fun beginRefundRequestForProduct(productIdentifier: String): Promise<AnyJSON> = refundRequestUnsupported()

    override fun showManageSubscriptions(): Promise<AnyJSON> =
      PurchasesResult.resolved(PurchasesResult.unsupported("showManageSubscriptions is only available on iOS."))

    override fun showInAppMessages(messageTypes: DoubleArray?): Promise<AnyJSON> {
      val types: List<InAppMessageType>? =
        messageTypes?.toList()?.mapNotNull { type -> InAppMessageType.values().getOrNull(type.toInt()) }
      commonShowInAppMessagesIfNeeded(AndroidHost.activity, types)
      return PurchasesResult.resolved(PurchasesResult.success(null))
    }

    override fun isWebPurchaseRedemptionURL(url: String): Boolean = commonIsWebPurchaseRedemptionURL(url)

    override fun redeemWebPurchase(url: String): Promise<AnyJSON> {
      val (promise, onResult) = PurchasesResult.pending()
      commonRedeemWebPurchase(url, onResult)
      return promise
    }

    // MARK: Virtual currencies

    override fun getVirtualCurrencies(): Promise<AnyJSON> {
      val (promise, onResult) = PurchasesResult.pending()
      commonGetVirtualCurrencies(onResult)
      return promise
    }

    override fun getCachedVirtualCurrencies(): AnyJSON = AnyJSON.from(commonGetCachedVirtualCurrencies())

    override fun invalidateVirtualCurrenciesCache() = commonInvalidateVirtualCurrenciesCache()

    override fun spendVirtualCurrencies(amounts: AnyJSON, reference: String?): Promise<AnyJSON> {
      val (promise, onResult) = PurchasesResult.pending()
      commonSpendVirtualCurrencies(amounts.toMap(dropNulls = true).orEmpty(), reference, onResult)
      return promise
    }

    // MARK: Customer attributes

    override fun setAttributes(attributes: AnyJSON) {
      // `null` values clear their attribute, so they stay in the map.
      val values = attributes.toMap().orEmpty().mapValues { (_, value) -> value?.toString() }
      commonSetAttributes(values)
    }

    override fun setReservedAttribute(attribute: ReservedAttribute, value: String?) = attribute.set(value)

    override fun getAttributesForCurrentUser(): AnyJSON = AnyJSON.from(commonGetAttributesForCurrentUser())

    override fun collectDeviceIdentifiers() = commonCollectDeviceIdentifiers()

    override fun setAppsFlyerConversionData(data: AnyJSON) = commonSetAppsFlyerConversionData(data.toMap())

    // MARK: Ads and paywall analytics

    override fun isAdTrackingEnabled(): Boolean = commonIsAdTrackingEnabled

    override fun setAdTrackingEnabled(enabled: Boolean) {
      commonIsAdTrackingEnabled = enabled
    }

    override fun trackAdEvent(event: AdEvent, data: AnyJSON) = event.track(data.toMap().orEmpty())

    override fun trackCustomPaywallImpression(data: AnyJSON) =
      commonTrackCustomPaywallImpression(data.toMap(dropNulls = true).orEmpty())

    override fun getAdRewards(adUnitId: String): Promise<AnyJSON> {
      val (promise, onResult) = PurchasesResult.pendingNullable()
      commonGetAdRewards(adUnitId, onResult)
      return promise
    }

    override fun generateRewardVerificationToken(impressionId: String): AnyJSON =
      AnyJSON.from(commonGenerateRewardVerificationToken(impressionId))

    override fun pollRewardVerification(clientTransactionId: String, trackingMetadata: AnyJSON): Promise<AnyJSON> {
      val (promise, onResult) = PurchasesResult.pending()
      commonPollRewardVerification(clientTransactionId, onResult, trackingMetadata.toMap(dropNulls = true))
      return promise
    }

    // MARK: Helpers

    private fun refundRequestUnsupported(): Promise<AnyJSON> =
      PurchasesResult.resolved(PurchasesResult.unsupported("Refund requests are only available on iOS."))
  }
}
