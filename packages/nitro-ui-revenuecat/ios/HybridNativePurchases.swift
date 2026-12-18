internal import Foundation
internal import NitroModules
internal import PurchasesHybridCommon
internal import RevenueCat

final class HybridNativePurchases: HybridNativePurchasesSpec {
  // MARK: Configuration

  static func configure(configuration: NitroPurchasesConfiguration) throws {
    let dangerousSettings = configuration.forceAllowTestStoreInReleaseBuilds == true
      ? DangerousSettings(autoSyncPurchases: true, forceAllowTestStoreInReleaseBuilds: true)
      : nil
    let purchases = Purchases.configure(
      apiKey: configuration.apiKey,
      appUserID: configuration.appUserID,
      purchasesAreCompletedBy: configuration.purchasesAreCompletedBy.stringValue,
      userDefaultsSuiteName: configuration.userDefaultsSuiteName,
      platformFlavor: PluginInfo.flavor,
      platformFlavorVersion: PluginInfo.version,
      storeKitVersion: configuration.storeKitVersion.stringValue,
      dangerousSettings: dangerousSettings,
      shouldShowInAppMessagesAutomatically: configuration.shouldShowInAppMessagesAutomatically ?? true,
      verificationMode: configuration.entitlementVerificationMode?.stringValue,
      diagnosticsEnabled: configuration.diagnosticsEnabled ?? false,
      automaticDeviceIdentifierCollectionEnabled: configuration.automaticDeviceIdentifierCollectionEnabled.map { NSNumber(value: $0) },
      preferredLocale: configuration.preferredUILocaleOverride,
      useExternalPurchaseCustomLinks: configuration.useExternalPurchaseCustomLinks ?? false,
      enableExternalPurchasesInSimulator: configuration.enableExternalPurchasesInSimulator ?? true,
      iamEnabled: configuration.iamEnabled,
      keychainAccessGroup: configuration.keychainAccessGroup,
      deviceIdentifierCollectionMode: configuration.deviceIdentifierCollectionMode?.stringValue,
      adTrackingEnabled: configuration.adTrackingEnabled.map { NSNumber(value: $0) }
    )
    purchases.delegate = PurchasesDelegateBridge.shared
  }

  static func isConfigured() throws -> Bool {
    return Purchases.isConfigured
  }

  static func setAllowSharingStoreAccount(allowSharing: Bool) throws {
    CommonFunctionality.setAllowSharingStoreAccount(allowSharing)
  }

  static func setSimulatesAskToBuyInSandbox(simulatesAskToBuyInSandbox: Bool) throws {
    CommonFunctionality.simulatesAskToBuyInSandbox = simulatesAskToBuyInSandbox
  }

  static func setPurchasesAreCompletedBy(purchasesAreCompletedBy: NitroPurchasesAreCompletedByType) throws {
    CommonFunctionality.setPurchasesAreCompletedBy(purchasesAreCompletedBy.stringValue)
  }

  static func setProxyURLString(url: String?) throws {
    CommonFunctionality.proxyURLString = url
  }

  static func getProxyURLString() throws -> String? {
    return CommonFunctionality.proxyURLString
  }

  static func overridePreferredLocale(locale: String?) throws {
    CommonFunctionality.overridePreferredLocale(locale)
  }

  // MARK: Logging and listeners

  static func setLogLevel(level: NitroLogLevel) throws {
    CommonFunctionality.setLogLevel(level.stringValue)
  }

  static func setLogHandler(handler: any Callback<(NitroLogLevel, String), Void>) throws {
    CommonFunctionality.setLogHander { logDetails in
      let level = (logDetails["logLevel"] as? String).flatMap(NitroLogLevel.init(fromString:)) ?? .info
      handler(level, logDetails["message"] as? String ?? "")
    }
  }

  static func setCustomerInfoUpdateListener(listener: any Callback<(NitroCustomerInfo), Void>) throws {
    PurchasesDelegateBridge.shared.onCustomerInfoUpdated = listener
  }

  static func setShouldPurchasePromoProductListener(listener: any Callback<(Double), Void>) throws {
    PurchasesDelegateBridge.shared.onShouldPurchasePromoProduct = listener
  }

  static func setTrackedEventListener(listener: any Callback<(Dictionary<String, AnyJSON>), Void>) throws {
    CommonFunctionality.setTrackedEventListener { event in
      listener(event.mapValues { AnyJSON(jsonObject: $0) })
    }
  }

  static func setDebugEventListener(listener: any Callback<(Dictionary<String, AnyJSON>), Void>) throws {
    // purchases-hybrid-common only reports debug events on Android.
  }

  static func setAuthenticationListener(
    onError: any Callback<(NitroPurchasesError), Void>,
    onAccessTokenUpdated: any Callback<(String?), Void>
  ) throws {
    CommonFunctionality.setAuthenticationListener(
      onError: { error in onError(NitroPurchasesError(error)) },
      onAccessTokenUpdated: { accessToken in onAccessTokenUpdated(accessToken) }
    )
  }

  // MARK: Customer and identity

  static func getAppUserID() throws -> String {
    return CommonFunctionality.appUserID
  }

  static func isAnonymous() throws -> Bool {
    return CommonFunctionality.isAnonymous
  }

  static func getCustomerInfo(
    onSuccess: any Callback<(NitroCustomerInfo), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.customerInfo(
      completion: HybridCompletion.decoding(NitroCustomerInfo.init(reader:), onSuccess: onSuccess, onError: onError)
    )
  }

  static func logIn(
    appUserID: String,
    onSuccess: any Callback<(NitroLogInResult), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.logIn(
      appUserID: appUserID,
      completion: HybridCompletion.decoding(NitroLogInResult.init(reader:), onSuccess: onSuccess, onError: onError)
    )
  }

  static func logOut(
    onSuccess: any Callback<(NitroCustomerInfo), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.logOut(
      completion: HybridCompletion.decoding(NitroCustomerInfo.init(reader:), onSuccess: onSuccess, onError: onError)
    )
  }

  static func logInWithIdentity(
    identity: NitroIdentityCredential,
    onSuccess: any Callback<(NitroCustomerInfo), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.logIn(
      identity: identity.dictionary,
      completion: HybridCompletion.decoding(NitroCustomerInfo.init(reader:), onSuccess: onSuccess, onError: onError)
    )
  }

  static func getCurrentAccessToken() throws -> String? {
    return CommonFunctionality.currentAccessToken
  }

  static func invalidateCustomerInfoCache() throws {
    CommonFunctionality.invalidateCustomerInfoCache()
  }

  static func getStorefront() throws -> any Promise<NitroStorefront?> {
    let promise = Promise___NitroUiRevenuecat__SwiftContainer_swift__Optional___NitroUiRevenuecat__NitroStorefront_.pending()
    CommonFunctionality.getStorefront { storefront in
      do {
        promise.resolve(result: try storefront.map { try NitroStorefront(reader: DictionaryReader($0)) })
      } catch {
        promise.reject(error: error)
      }
    }
    return promise
  }

  // MARK: Offerings and products

  static func getOfferings(
    onSuccess: any Callback<(NitroOfferings), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.getOfferings(
      completion: HybridCompletion.decoding(NitroOfferings.init(reader:), onSuccess: onSuccess, onError: onError)
    )
  }

  static func getCurrentOfferingForPlacement(placementIdentifier: String) throws -> any Promise<NitroOffering?> {
    let promise = Promise___NitroUiRevenuecat__SwiftContainer_swift__Optional___NitroUiRevenuecat__NitroOffering_.pending()
    // An offering that fails to load resolves as `null`, as in react-native-purchases.
    CommonFunctionality.getCurrentOffering(forPlacement: placementIdentifier) { offering, _ in
      do {
        promise.resolve(result: try offering.map { try NitroOffering(reader: DictionaryReader($0)) })
      } catch {
        promise.reject(error: error)
      }
    }
    return promise
  }

  static func syncAttributesAndOfferingsIfNeeded(
    onSuccess: any Callback<(NitroOfferings), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.syncAttributesAndOfferingsIfNeeded(
      completion: HybridCompletion.decoding(NitroOfferings.init(reader:), onSuccess: onSuccess, onError: onError)
    )
  }

  static func setAppstackAttributionParams(
    data: Dictionary<String, AnyJSON>,
    onSuccess: any Callback<(NitroOfferings), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.setAppstackAttributionParams(
      try data.jsonObjects(),
      completion: HybridCompletion.decoding(NitroOfferings.init(reader:), onSuccess: onSuccess, onError: onError)
    )
  }

  static func getProducts(
    productIdentifiers: [String],
    type: NitroProductQueryType,
    onSuccess: any Callback<([NitroStoreProduct]), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.getProductInfo(productIdentifiers) { products in
      HybridCompletion.deliver(
        { try products.map { try NitroStoreProduct(reader: DictionaryReader($0)) } },
        onSuccess: onSuccess,
        onError: onError
      )
    }
  }

  static func checkTrialOrIntroductoryPriceEligibility(
    productIdentifiers: [String]
  ) throws -> any Promise<Dictionary<String, NitroIntroEligibility>> {
    let promise = Promise___NitroUiRevenuecat__Record_swift__String___NitroUiRevenuecat__NitroIntroEligibility.pending()
    CommonFunctionality.checkTrialOrIntroductoryPriceEligibility(for: productIdentifiers) { eligibilities in
      do {
        promise.resolve(result: try DictionaryReader(eligibilities).entries(NitroIntroEligibility.init(reader:)))
      } catch {
        promise.reject(error: error)
      }
    }
    return promise
  }

  static func getPromotionalOffer(
    productIdentifier: String,
    discountIdentifier: String,
    onSuccess: any Callback<(NitroPromotionalOffer), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.promotionalOffer(
      for: productIdentifier,
      discountIdentifier: discountIdentifier,
      completion: HybridCompletion.decoding(NitroPromotionalOffer.init(reader:), onSuccess: onSuccess, onError: onError)
    )
  }

  static func getEligibleWinBackOffers(
    productIdentifier: String,
    onSuccess: any Callback<([NitroStoreProductDiscount]), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.eligibleWinBackOffers(for: productIdentifier) { offers, error in
      if let error {
        onError(NitroPurchasesError(error))
        return
      }
      HybridCompletion.deliver(
        { try (offers ?? []).map { try NitroStoreProductDiscount(reader: DictionaryReader($0)) } },
        onSuccess: onSuccess,
        onError: onError
      )
    }
  }

  // MARK: Purchases

  static func purchase(
    options: NitroPurchaseOptions,
    onSuccess: any Callback<(NitroMakePurchaseResult), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.purchase(
      options: options.dictionary,
      completion: HybridCompletion.decoding(NitroMakePurchaseResult.init(reader:), onSuccess: onSuccess, onError: onError)
    )
  }

  static func makeDeferredPurchase(
    callbackId: Double,
    onSuccess: any Callback<(NitroMakePurchaseResult), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    guard let startPurchase = PurchasesDelegateBridge.shared.deferredPurchase(callbackId: callbackId) else {
      throw RuntimeError("No promoted purchase is waiting for callback id \(callbackId).")
    }
    CommonFunctionality.makeDeferredPurchase(
      startPurchase,
      completion: HybridCompletion.decoding(NitroMakePurchaseResult.init(reader:), onSuccess: onSuccess, onError: onError)
    )
  }

  static func restorePurchases(
    onSuccess: any Callback<(NitroCustomerInfo), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.restorePurchases(
      completion: HybridCompletion.decoding(NitroCustomerInfo.init(reader:), onSuccess: onSuccess, onError: onError)
    )
  }

  static func syncPurchases(
    onSuccess: any Callback<(NitroCustomerInfo), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.syncPurchases(
      completion: HybridCompletion.decoding(NitroCustomerInfo.init(reader:), onSuccess: onSuccess, onError: onError)
    )
  }

  static func syncAmazonPurchase(options: NitroSyncAmazonPurchaseOptions) throws {
    throw RuntimeError("Amazon purchases are only available on Android.")
  }

  static func recordPurchase(
    productIdentifier: String,
    onSuccess: any Callback<(NitroStoreTransaction), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.recordPurchase(
      productID: productIdentifier,
      completion: HybridCompletion.decoding(NitroStoreTransaction.init(reader:), onSuccess: onSuccess, onError: onError)
    )
  }

  static func canMakePayments(
    features: [BILLING_FEATURE],
    onSuccess: any Callback<(Bool), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    onSuccess(CommonFunctionality.canMakePaymentsWithFeatures(features.map { Int($0.rawValue) }))
  }

  static func presentCodeRedemptionSheet() throws {
    CommonFunctionality.presentCodeRedemptionSheet()
  }

  static func enableAdServicesAttributionTokenCollection() throws {
    CommonFunctionality.enableAdServicesAttributionTokenCollection()
  }

  static func beginRefundRequestForActiveEntitlement(
    onSuccess: any Callback<(REFUND_REQUEST_STATUS), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.beginRefundRequestForActiveEntitlement(
      completion: refundRequestCompletion(onSuccess: onSuccess, onError: onError)
    )
  }

  static func beginRefundRequestForEntitlement(
    entitlementIdentifier: String,
    onSuccess: any Callback<(REFUND_REQUEST_STATUS), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.beginRefundRequest(
      entitlementId: entitlementIdentifier,
      completion: refundRequestCompletion(onSuccess: onSuccess, onError: onError)
    )
  }

  static func beginRefundRequestForProduct(
    productIdentifier: String,
    onSuccess: any Callback<(REFUND_REQUEST_STATUS), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.beginRefundRequest(
      productId: productIdentifier,
      completion: refundRequestCompletion(onSuccess: onSuccess, onError: onError)
    )
  }

  static func showManageSubscriptions(
    onSuccess: any Callback<(), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.showManageSubscriptions { error in
      if let error {
        onError(NitroPurchasesError(error))
      } else {
        onSuccess()
      }
    }
  }

  static func showInAppMessages(messageTypes: [IN_APP_MESSAGE_TYPE]?) throws -> any Promise<Void> {
    let promise = Promise_void.pending()
    let completion = { promise.resolve() }
    if let messageTypes {
      let rawValues = Set(messageTypes.map { NSNumber(value: $0.rawValue) })
      CommonFunctionality.showStoreMessages(forRawValues: rawValues, completion: completion)
    } else {
      CommonFunctionality.showStoreMessages(completion: completion)
    }
    return promise
  }

  static func isWebPurchaseRedemptionURL(url: String) throws -> Bool {
    return CommonFunctionality.isWebPurchaseRedemptionURL(urlString: url)
  }

  static func redeemWebPurchase(
    url: String,
    onSuccess: any Callback<(NitroWebPurchaseRedemptionResult), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.redeemWebPurchase(
      urlString: url,
      completion: HybridCompletion.decoding(
        NitroWebPurchaseRedemptionResult.init(reader:),
        onSuccess: onSuccess,
        onError: onError
      )
    )
  }

  // MARK: Virtual currencies

  static func getVirtualCurrencies(
    onSuccess: any Callback<(NitroVirtualCurrencies), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.getVirtualCurrencies(
      completion: HybridCompletion.decoding(NitroVirtualCurrencies.init(reader:), onSuccess: onSuccess, onError: onError)
    )
  }

  static func getCachedVirtualCurrencies() throws -> NitroVirtualCurrencies? {
    return try CommonFunctionality.getCachedVirtualCurrencies().map {
      try NitroVirtualCurrencies(reader: DictionaryReader($0))
    }
  }

  static func invalidateVirtualCurrenciesCache() throws {
    CommonFunctionality.invalidateVirtualCurrenciesCache()
  }

  static func spendVirtualCurrencies(
    amounts: Dictionary<String, Double>,
    reference: String?,
    onSuccess: any Callback<(NitroVirtualCurrencies), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.spendVirtualCurrencies(
      amounts: amounts,
      reference: reference,
      completion: HybridCompletion.decoding(NitroVirtualCurrencies.init(reader:), onSuccess: onSuccess, onError: onError)
    )
  }

  // MARK: Customer attributes

  static func setAttributes(attributes: Dictionary<String, String?>) throws {
    // `nil` values clear their attribute, so they stay in the dictionary as `NSNull`.
    CommonFunctionality.setAttributes(attributes.mapValues { $0 ?? NSNull() })
  }

  static func setReservedAttribute(attribute: ReservedAttribute, value: String?) throws {
    attribute.set(value)
  }

  static func getAttributesForCurrentUser() throws -> [NitroCustomerAttribute] {
    return try CommonFunctionality.getAttributesForCurrentUser().map {
      try NitroCustomerAttribute(reader: DictionaryReader($0))
    }
  }

  static func collectDeviceIdentifiers() throws {
    CommonFunctionality.collectDeviceIdentifiers()
  }

  static func setAppsFlyerConversionData(data: Dictionary<String, AnyJSON>) throws {
    CommonFunctionality.setAppsFlyerConversionData(try data.jsonObjects())
  }

  // MARK: Ads and paywall analytics

  static func isAdTrackingEnabled() throws -> Bool {
    return CommonFunctionality.adTrackingEnabled
  }

  static func setAdTrackingEnabled(enabled: Bool) throws {
    CommonFunctionality.adTrackingEnabled = enabled
  }

  static func trackAdDisplayed(data: NitroAdImpressionData) throws {
    CommonFunctionality.trackAdDisplayed(data.dictionary)
  }

  static func trackAdOpened(data: NitroAdImpressionData) throws {
    CommonFunctionality.trackAdOpened(data.dictionary)
  }

  static func trackAdLoaded(data: NitroAdImpressionData) throws {
    CommonFunctionality.trackAdLoaded(data.dictionary)
  }

  static func trackAdRevenue(data: NitroAdRevenueData) throws {
    CommonFunctionality.trackAdRevenue(data.dictionary)
  }

  static func trackAdFailedToLoad(data: NitroAdFailedToLoadData) throws {
    CommonFunctionality.trackAdFailedToLoad(data.dictionary)
  }

  static func trackAdRewardEarnedUnverified(data: NitroAdImpressionData) throws {
    CommonFunctionality.trackAdRewardEarnedUnverified(data.dictionary)
  }

  static func trackRewardedAdPromptShown(data: NitroAdRewardPromptData) throws {
    CommonFunctionality.trackRewardedAdPromptShown(data.dictionary)
  }

  static func trackRewardedAdPromptAccepted(data: NitroAdRewardPromptData) throws {
    CommonFunctionality.trackRewardedAdPromptAccepted(data.dictionary)
  }

  static func trackCustomPaywallImpression(impression: NitroCustomPaywallImpression) throws {
    CommonFunctionality.trackCustomPaywallImpression(impression.dictionary)
  }

  static func getAdRewards(
    adUnitId: String,
    onSuccess: any Callback<(NitroConfiguredAdRewards?), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.getAdRewards(adUnitId: adUnitId) { adRewards, error in
      if let error {
        onError(NitroPurchasesError(error))
        return
      }
      HybridCompletion.deliver(
        { try adRewards.map { try NitroConfiguredAdRewards(reader: DictionaryReader($0)) } },
        onSuccess: onSuccess,
        onError: onError
      )
    }
  }

  static func generateRewardVerificationToken(impressionId: String) throws -> NitroRewardVerificationToken {
    guard let token = CommonFunctionality.generateRewardVerificationToken(impressionId: impressionId) else {
      throw RuntimeError("Reward verification requires iOS 15 or newer.")
    }
    return try NitroRewardVerificationToken(reader: DictionaryReader(token))
  }

  static func pollRewardVerification(
    clientTransactionId: String,
    trackingMetadata: NitroAdImpressionData?,
    onSuccess: any Callback<(NitroRewardVerificationResult), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) throws {
    CommonFunctionality.pollRewardVerification(
      clientTransactionId: clientTransactionId,
      trackingMetadata: trackingMetadata?.dictionary,
      completion: HybridCompletion.decoding(
        NitroRewardVerificationResult.init(reader:),
        onSuccess: onSuccess,
        onError: onError
      )
    )
  }

  // MARK: Helpers

  /// A refund request completion: success without an error, `userCancelled` for a cancelled request.
  private static func refundRequestCompletion(
    onSuccess: any Callback<(REFUND_REQUEST_STATUS), Void>,
    onError: any Callback<(NitroPurchasesError), Void>
  ) -> (ErrorContainer?) -> Void {
    return { error in
      guard let error else {
        onSuccess(.success)
        return
      }
      if error.info["userCancelled"] as? Bool == true {
        onSuccess(.userCancelled)
      } else {
        onError(NitroPurchasesError(error))
      }
    }
  }
}
