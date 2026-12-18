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
import com.revenuecat.purchases.PurchasesErrorCode
import com.revenuecat.purchases.Store
import com.revenuecat.purchases.hybridcommon.ErrorContainer
import com.revenuecat.purchases.hybridcommon.OnResultAny
import com.revenuecat.purchases.hybridcommon.OnNullableResult
import com.revenuecat.purchases.hybridcommon.OnResultList
import com.revenuecat.purchases.hybridcommon.OnResult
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
import com.revenuecat.purchases.hybridcommon.trackRewardedAdPromptAccepted as commonTrackRewardedAdPromptAccepted
import com.revenuecat.purchases.hybridcommon.trackRewardedAdPromptShown as commonTrackRewardedAdPromptShown
import com.revenuecat.purchases.hybridcommon.trackAdRewardEarnedUnverified as commonTrackAdRewardEarnedUnverified
import com.revenuecat.purchases.hybridcommon.trackAdFailedToLoad as commonTrackAdFailedToLoad
import com.revenuecat.purchases.hybridcommon.trackAdRevenue as commonTrackAdRevenue
import com.revenuecat.purchases.hybridcommon.trackAdLoaded as commonTrackAdLoaded
import com.revenuecat.purchases.hybridcommon.trackAdOpened as commonTrackAdOpened
import com.revenuecat.purchases.hybridcommon.trackAdDisplayed as commonTrackAdDisplayed

@Keep
@DoNotStrip
class HybridNativePurchases : HybridNativePurchasesSpec() {
  @Suppress("TooManyFunctions")
  companion object : HybridNativePurchasesSpec.Companion {
    // MARK: Configuration

    override fun configure(configuration: NitroPurchasesConfiguration) {
      val dangerousSettings =
        if (configuration.forceAllowTestStoreInReleaseBuilds == true) {
          DangerousSettings(autoSyncPurchases = true).also { it.forceAllowTestStoreInReleaseBuilds() }
        } else {
          DangerousSettings(autoSyncPurchases = true)
        }
      commonConfigure(
        context = AndroidHost.context.applicationContext,
        apiKey = configuration.apiKey,
        appUserID = configuration.appUserID,
        purchasesAreCompletedBy = configuration.purchasesAreCompletedBy.stringValue,
        platformInfo = PlatformInfo(PluginInfo.FLAVOR, PluginInfo.VERSION),
        store =
          when (configuration.store) {
            NitroAndroidStore.AMAZON -> Store.AMAZON
            NitroAndroidStore.GALAXY -> Store.GALAXY
            NitroAndroidStore.PLAY_STORE, null -> Store.PLAY_STORE
          },
        dangerousSettings = dangerousSettings,
        shouldShowInAppMessagesAutomatically = configuration.shouldShowInAppMessagesAutomatically,
        verificationMode = configuration.entitlementVerificationMode?.stringValue,
        pendingTransactionsForPrepaidPlansEnabled = configuration.pendingTransactionsForPrepaidPlansEnabled,
        diagnosticsEnabled = configuration.diagnosticsEnabled,
        automaticDeviceIdentifierCollectionEnabled = configuration.automaticDeviceIdentifierCollectionEnabled,
        preferredLocale = configuration.preferredUILocaleOverride,
        galaxyBillingMode = configuration.galaxyBillingMode,
        iamEnabled = configuration.iamEnabled,
        deviceIdentifierCollectionMode = configuration.deviceIdentifierCollectionMode?.stringValue,
        adTrackingEnabled = configuration.adTrackingEnabled,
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

    override fun setPurchasesAreCompletedBy(purchasesAreCompletedBy: NitroPurchasesAreCompletedByType) =
      commonSetPurchasesAreCompletedBy(purchasesAreCompletedBy.stringValue)

    override fun setProxyURLString(url: String?) = commonSetProxyURLString(url)

    override fun getProxyURLString(): String? = commonGetProxyURLString()

    override fun overridePreferredLocale(locale: String?) = commonOverridePreferredLocale(locale)

    // MARK: Logging and listeners

    override fun setLogLevel(level: NitroLogLevel) = commonSetLogLevel(level.stringValue)

    override fun setLogHandler(handler: Callback<(logLevel: NitroLogLevel, message: String) -> Unit>) =
      commonSetLogHandler { logDetails ->
        val level = logDetails["logLevel"]?.let(NitroLogLevel::fromString) ?: NitroLogLevel.INFO
        handler.callAndForget(level, logDetails["message"].orEmpty())
      }

    override fun setCustomerInfoUpdateListener(listener: Callback<(customerInfo: NitroCustomerInfo) -> Unit>) {
      CustomerInfoListenerBridge.listener = listener
    }

    override fun setShouldPurchasePromoProductListener(listener: Callback<(callbackId: Double) -> Unit>) {
      // Promoted purchases are an App Store feature.
    }

    override fun setTrackedEventListener(listener: Callback<(event: Map<String, AnyJSON>) -> Unit>) =
      commonSetTrackedEventListener { event -> listener.callAndForget(event.mapValues { (_, value) -> AnyJSON.from(value) }) }

    override fun setDebugEventListener(listener: Callback<(event: Map<String, AnyJSON>) -> Unit>) =
      commonSetDebugEventListener { event -> listener.callAndForget(event.mapValues { (_, value) -> AnyJSON.from(value) }) }

    override fun setAuthenticationListener(
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
      onAccessTokenUpdated: Callback<(accessToken: String?) -> Unit>,
    ) = commonSetAuthenticationListener(
      onError = { error -> onError.callAndForget(error.toNitroPurchasesError()) },
      onAccessTokenUpdated = { accessToken -> onAccessTokenUpdated.callAndForget(accessToken) },
    )

    // MARK: Customer and identity

    override fun getAppUserID(): String = commonGetAppUserID()

    override fun isAnonymous(): Boolean = commonIsAnonymous()

    override fun getCustomerInfo(
      onSuccess: Callback<(customerInfo: NitroCustomerInfo) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = commonGetCustomerInfo(HybridResult.decoding({ it.toNitroCustomerInfo() }, onSuccess, onError))

    override fun logIn(
      appUserID: String,
      onSuccess: Callback<(logInResult: NitroLogInResult) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = commonLogIn(appUserID, HybridResult.decoding({ it.toNitroLogInResult() }, onSuccess, onError))

    override fun logOut(
      onSuccess: Callback<(customerInfo: NitroCustomerInfo) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = commonLogOut(HybridResult.decoding({ it.toNitroCustomerInfo() }, onSuccess, onError))

    override fun logInWithIdentity(
      identity: NitroIdentityCredential,
      onSuccess: Callback<(customerInfo: NitroCustomerInfo) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = commonLogInWithIdentity(identity.toMap(), HybridResult.decoding({ it.toNitroCustomerInfo() }, onSuccess, onError))

    override fun getCurrentAccessToken(): String? = commonGetCurrentAccessToken()

    override fun invalidateCustomerInfoCache() = commonInvalidateCustomerInfoCache()

    override fun getStorefront(): Promise<NitroStorefront?> {
      val promise = Promise<NitroStorefront?>()
      commonGetStorefront { storefront ->
        try {
          promise.resolve(storefront?.let { MapReader(it).toNitroStorefront() })
        } catch (error: IllegalStateException) {
          promise.reject(error)
        }
      }
      return promise
    }

    // MARK: Offerings and products

    override fun getOfferings(
      onSuccess: Callback<(offerings: NitroOfferings) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = commonGetOfferings(HybridResult.decoding({ it.toNitroOfferings() }, onSuccess, onError))

    override fun getCurrentOfferingForPlacement(placementIdentifier: String): Promise<NitroOffering?> {
      val promise = Promise<NitroOffering?>()
      // An offering that fails to load resolves as `null`, as in react-native-purchases.
      commonGetCurrentOfferingForPlacement(
        placementIdentifier,
        object : OnNullableResult {
          override fun onReceived(map: Map<String, *>?) {
            try {
              promise.resolve(map?.let { MapReader(it).toNitroOffering() })
            } catch (error: IllegalStateException) {
              promise.reject(error)
            }
          }

          override fun onError(errorContainer: ErrorContainer) = promise.resolve(null)
        },
      )
      return promise
    }

    override fun syncAttributesAndOfferingsIfNeeded(
      onSuccess: Callback<(offerings: NitroOfferings) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = commonSyncAttributesAndOfferingsIfNeeded(HybridResult.decoding({ it.toNitroOfferings() }, onSuccess, onError))

    override fun setAppstackAttributionParams(
      data: Map<String, AnyJSON>,
      onSuccess: Callback<(offerings: NitroOfferings) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) {
      val values = buildMap { data.forEach { (key, value) -> value.toValue(dropNulls = true)?.let { put(key, it) } } }
      commonSetAppstackAttributionParams(values, HybridResult.decoding({ it.toNitroOfferings() }, onSuccess, onError))
    }

    override fun getProducts(
      productIdentifiers: Array<String>,
      type: NitroProductQueryType,
      onSuccess: Callback<(products: Array<NitroStoreProduct>) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = commonGetProductInfo(
      productIdentifiers.toList(),
      type.stringValue,
      object : OnResultList {
        override fun onReceived(map: List<Map<String, *>>) =
          HybridResult.deliver({ map.map { MapReader(it).toNitroStoreProduct() }.toTypedArray() }, onSuccess, onError)

        override fun onError(errorContainer: ErrorContainer) = onError.callAndForget(errorContainer.toNitroPurchasesError())
      },
    )

    override fun checkTrialOrIntroductoryPriceEligibility(
      productIdentifiers: Array<String>,
    ): Promise<Map<String, NitroIntroEligibility>> =
      Promise.resolved(
        MapReader(commonCheckTrialOrIntroductoryPriceEligibility(productIdentifiers.toList()))
          .entries { it.toNitroIntroEligibility() },
      )

    override fun getPromotionalOffer(
      productIdentifier: String,
      discountIdentifier: String,
      onSuccess: Callback<(promotionalOffer: NitroPromotionalOffer) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = onError.callAndForget(unsupported("Promotional offers are only available on iOS."))

    override fun getEligibleWinBackOffers(
      productIdentifier: String,
      onSuccess: Callback<(winBackOffers: Array<NitroStoreProductDiscount>) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = onError.callAndForget(unsupported("Win-back offers are only available on iOS."))

    // MARK: Purchases

    override fun purchase(
      options: NitroPurchaseOptions,
      onSuccess: Callback<(purchaseResult: NitroMakePurchaseResult) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = commonPurchase(
      AndroidHost.activity,
      options.toMap(),
      HybridResult.decoding({ it.toNitroMakePurchaseResult() }, onSuccess, onError),
    )

    override fun makeDeferredPurchase(
      callbackId: Double,
      onSuccess: Callback<(purchaseResult: NitroMakePurchaseResult) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = onError.callAndForget(unsupported("Promoted purchases are only available on iOS."))

    override fun restorePurchases(
      onSuccess: Callback<(customerInfo: NitroCustomerInfo) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = commonRestorePurchases(HybridResult.decoding({ it.toNitroCustomerInfo() }, onSuccess, onError))

    override fun syncPurchases(
      onSuccess: Callback<(customerInfo: NitroCustomerInfo) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = commonSyncPurchases(HybridResult.decoding({ it.toNitroCustomerInfo() }, onSuccess, onError))

    override fun syncAmazonPurchase(options: NitroSyncAmazonPurchaseOptions) =
      Purchases.sharedInstance.syncAmazonPurchase(
        options.productID,
        options.receiptID,
        options.amazonUserID,
        options.isoCurrencyCode,
        options.price,
        options.purchaseTime.toLong(),
      )

    override fun recordPurchase(
      productIdentifier: String,
      onSuccess: Callback<(transaction: NitroStoreTransaction) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = onError.callAndForget(unsupported("recordPurchase is only available on iOS."))

    override fun canMakePayments(
      features: Array<BILLING_FEATURE>,
      onSuccess: Callback<(canMakePayments: Boolean) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = commonCanMakePayments(
      AndroidHost.context.applicationContext,
      features.map { it.value },
      object : OnResultAny<Boolean> {
        override fun onReceived(result: Boolean) = onSuccess.callAndForget(result)

        override fun onError(errorContainer: ErrorContainer?) {
          if (errorContainer != null) {
            onError.callAndForget(errorContainer.toNitroPurchasesError())
          } else {
            onSuccess.callAndForget(false)
          }
        }
      },
    )

    override fun presentCodeRedemptionSheet() {
      // Offer code redemption is an App Store feature.
    }

    override fun enableAdServicesAttributionTokenCollection() {
      // AdServices is an Apple framework.
    }

    override fun beginRefundRequestForActiveEntitlement(
      onSuccess: Callback<(status: REFUND_REQUEST_STATUS) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = onError.callAndForget(refundRequestUnsupported())

    override fun beginRefundRequestForEntitlement(
      entitlementIdentifier: String,
      onSuccess: Callback<(status: REFUND_REQUEST_STATUS) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = onError.callAndForget(refundRequestUnsupported())

    override fun beginRefundRequestForProduct(
      productIdentifier: String,
      onSuccess: Callback<(status: REFUND_REQUEST_STATUS) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = onError.callAndForget(refundRequestUnsupported())

    override fun showManageSubscriptions(
      onSuccess: Callback<() -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = onError.callAndForget(unsupported("showManageSubscriptions is only available on iOS."))

    override fun showInAppMessages(messageTypes: Array<IN_APP_MESSAGE_TYPE>?): Promise<Unit> {
      val types: List<InAppMessageType>? =
        messageTypes?.mapNotNull { type -> InAppMessageType.values().getOrNull(type.value) }
      commonShowInAppMessagesIfNeeded(AndroidHost.activity, types)
      return Promise.resolved(Unit)
    }

    override fun isWebPurchaseRedemptionURL(url: String): Boolean = commonIsWebPurchaseRedemptionURL(url)

    override fun redeemWebPurchase(
      url: String,
      onSuccess: Callback<(redemptionResult: NitroWebPurchaseRedemptionResult) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = commonRedeemWebPurchase(url, HybridResult.decoding({ it.toNitroWebPurchaseRedemptionResult() }, onSuccess, onError))

    // MARK: Virtual currencies

    override fun getVirtualCurrencies(
      onSuccess: Callback<(virtualCurrencies: NitroVirtualCurrencies) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = commonGetVirtualCurrencies(HybridResult.decoding({ it.toNitroVirtualCurrencies() }, onSuccess, onError))

    override fun getCachedVirtualCurrencies(): NitroVirtualCurrencies? =
      commonGetCachedVirtualCurrencies()?.let { MapReader(it).toNitroVirtualCurrencies() }

    override fun invalidateVirtualCurrenciesCache() = commonInvalidateVirtualCurrenciesCache()

    override fun spendVirtualCurrencies(
      amounts: Map<String, Double>,
      reference: String?,
      onSuccess: Callback<(virtualCurrencies: NitroVirtualCurrencies) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = commonSpendVirtualCurrencies(amounts, reference, HybridResult.decoding({ it.toNitroVirtualCurrencies() }, onSuccess, onError))

    // MARK: Customer attributes

    // `null` values clear their attribute.
    override fun setAttributes(attributes: Map<String, String?>) = commonSetAttributes(attributes)

    override fun setReservedAttribute(attribute: ReservedAttribute, value: String?) = attribute.set(value)

    override fun getAttributesForCurrentUser(): Array<NitroCustomerAttribute> =
      commonGetAttributesForCurrentUser().map { MapReader(it).toNitroCustomerAttribute() }.toTypedArray()

    override fun collectDeviceIdentifiers() = commonCollectDeviceIdentifiers()

    override fun setAppsFlyerConversionData(data: Map<String, AnyJSON>) =
      commonSetAppsFlyerConversionData(data.mapValues { (_, value) -> value.toValue() })

    // MARK: Ads and paywall analytics

    override fun isAdTrackingEnabled(): Boolean = commonIsAdTrackingEnabled

    override fun setAdTrackingEnabled(enabled: Boolean) {
      commonIsAdTrackingEnabled = enabled
    }

    override fun trackAdDisplayed(data: NitroAdImpressionData) = commonTrackAdDisplayed(data.toMap())

    override fun trackAdOpened(data: NitroAdImpressionData) = commonTrackAdOpened(data.toMap())

    override fun trackAdLoaded(data: NitroAdImpressionData) = commonTrackAdLoaded(data.toMap())

    override fun trackAdRevenue(data: NitroAdRevenueData) = commonTrackAdRevenue(data.toMap())

    override fun trackAdFailedToLoad(data: NitroAdFailedToLoadData) = commonTrackAdFailedToLoad(data.toMap())

    override fun trackAdRewardEarnedUnverified(data: NitroAdImpressionData) = commonTrackAdRewardEarnedUnverified(data.toMap())

    override fun trackRewardedAdPromptShown(data: NitroAdRewardPromptData) = commonTrackRewardedAdPromptShown(data.toMap())

    override fun trackRewardedAdPromptAccepted(data: NitroAdRewardPromptData) =
      commonTrackRewardedAdPromptAccepted(data.toMap())

    override fun trackCustomPaywallImpression(impression: NitroCustomPaywallImpression) =
      commonTrackCustomPaywallImpression(impression.toMap())

    override fun getAdRewards(
      adUnitId: String,
      onSuccess: Callback<(adRewards: NitroConfiguredAdRewards?) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = commonGetAdRewards(adUnitId, HybridResult.nullableDecoding({ it.toNitroConfiguredAdRewards() }, onSuccess, onError))

    override fun generateRewardVerificationToken(impressionId: String): NitroRewardVerificationToken =
      MapReader(commonGenerateRewardVerificationToken(impressionId)).toNitroRewardVerificationToken()

    override fun pollRewardVerification(
      clientTransactionId: String,
      trackingMetadata: NitroAdImpressionData?,
      onSuccess: Callback<(verificationResult: NitroRewardVerificationResult) -> Unit>,
      onError: Callback<(error: NitroPurchasesError) -> Unit>,
    ) = commonPollRewardVerification(
      clientTransactionId,
      HybridResult.decoding({ it.toNitroRewardVerificationResult() }, onSuccess, onError),
      trackingMetadata?.toMap(),
    )

    // MARK: Helpers

    private fun unsupported(message: String): NitroPurchasesError =
      PurchasesErrorCode.UnsupportedError.toNitroPurchasesError(message)

    private fun refundRequestUnsupported(): NitroPurchasesError = unsupported("Refund requests are only available on iOS.")
  }
}
