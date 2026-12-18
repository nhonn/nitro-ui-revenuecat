internal import Foundation
internal import NitroModules
internal import PurchasesHybridCommon
internal import RevenueCat

final class HybridNativePurchases: HybridNativePurchasesSpec {
  // MARK: Configuration

  static func configure(configuration: AnyJSON) throws {
    let setup: PurchasesSetup = try configuration.decode()
    let dangerousSettings = setup.dangerousSettings?.forceAllowTestStoreInReleaseBuilds == true
      ? DangerousSettings(autoSyncPurchases: true, forceAllowTestStoreInReleaseBuilds: true)
      : nil
    let purchases = Purchases.configure(
      apiKey: setup.apiKey,
      appUserID: setup.appUserID,
      purchasesAreCompletedBy: setup.purchasesAreCompletedBy,
      userDefaultsSuiteName: setup.userDefaultsSuiteName,
      platformFlavor: PluginInfo.flavor,
      platformFlavorVersion: PluginInfo.version,
      storeKitVersion: setup.storeKitVersion ?? "DEFAULT",
      dangerousSettings: dangerousSettings,
      shouldShowInAppMessagesAutomatically: setup.shouldShowInAppMessagesAutomatically ?? true,
      verificationMode: setup.entitlementVerificationMode,
      diagnosticsEnabled: setup.diagnosticsEnabled ?? false,
      automaticDeviceIdentifierCollectionEnabled: setup.automaticDeviceIdentifierCollectionEnabled.map { NSNumber(value: $0) },
      preferredLocale: setup.preferredUILocaleOverride,
      useExternalPurchaseCustomLinks: setup.useExternalPurchaseCustomLinks ?? false,
      enableExternalPurchasesInSimulator: setup.enableExternalPurchasesInSimulator ?? true,
      iamEnabled: setup.iamEnabled ?? false,
      keychainAccessGroup: setup.keychainAccessGroup,
      deviceIdentifierCollectionMode: setup.deviceIdentifierCollectionMode,
      adTrackingEnabled: setup.adTrackingEnabled.map { NSNumber(value: $0) }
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

  static func setPurchasesAreCompletedBy(purchasesAreCompletedBy: String) throws {
    CommonFunctionality.setPurchasesAreCompletedBy(purchasesAreCompletedBy)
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

  static func setLogLevel(level: String) throws {
    CommonFunctionality.setLogLevel(level)
  }

  static func setLogHandler(handler: any Callback<(AnyJSON), Void>) throws {
    CommonFunctionality.setLogHander { logDetails in
      handler(AnyJSON(jsonObject: logDetails))
    }
  }

  static func setCustomerInfoUpdateListener(listener: any Callback<(AnyJSON), Void>) throws {
    PurchasesDelegateBridge.shared.onCustomerInfoUpdated = listener
  }

  static func setShouldPurchasePromoProductListener(listener: any Callback<(Double), Void>) throws {
    PurchasesDelegateBridge.shared.onShouldPurchasePromoProduct = listener
  }

  static func setTrackedEventListener(listener: any Callback<(AnyJSON), Void>) throws {
    CommonFunctionality.setTrackedEventListener { event in
      listener(AnyJSON(jsonObject: event))
    }
  }

  static func setDebugEventListener(listener: any Callback<(AnyJSON), Void>) throws {
    // purchases-hybrid-common only reports debug events on Android.
  }

  static func setAuthenticationListener(
    onError: any Callback<(AnyJSON), Void>,
    onAccessTokenUpdated: any Callback<(String?), Void>
  ) throws {
    CommonFunctionality.setAuthenticationListener(
      onError: { error in onError(AnyJSON(jsonObject: PurchasesResult.payload(of: error))) },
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

  static func getCustomerInfo() throws -> any Promise<AnyJSON> {
    let (promise, completion) = PurchasesResult.pending()
    CommonFunctionality.customerInfo(completion: completion)
    return promise
  }

  static func logIn(appUserID: String) throws -> any Promise<AnyJSON> {
    let (promise, completion) = PurchasesResult.pending()
    CommonFunctionality.logIn(appUserID: appUserID, completion: completion)
    return promise
  }

  static func logOut() throws -> any Promise<AnyJSON> {
    let (promise, completion) = PurchasesResult.pending()
    CommonFunctionality.logOut(completion: completion)
    return promise
  }

  static func logInWithIdentity(identity: AnyJSON) throws -> any Promise<AnyJSON> {
    let (promise, completion) = PurchasesResult.pending()
    CommonFunctionality.logIn(identity: try identity.dictionary() ?? [:], completion: completion)
    return promise
  }

  static func getCurrentAccessToken() throws -> String? {
    return CommonFunctionality.currentAccessToken
  }

  static func invalidateCustomerInfoCache() throws {
    CommonFunctionality.invalidateCustomerInfoCache()
  }

  static func getStorefront() throws -> any Promise<AnyJSON> {
    let (promise, completion) = PurchasesResult.pending()
    CommonFunctionality.getStorefront { storefront in completion(storefront, nil) }
    return promise
  }

  // MARK: Offerings and products

  static func getOfferings() throws -> any Promise<AnyJSON> {
    let (promise, completion) = PurchasesResult.pending()
    CommonFunctionality.getOfferings(completion: completion)
    return promise
  }

  static func getCurrentOfferingForPlacement(placementIdentifier: String) throws -> any Promise<AnyJSON> {
    let (promise, completion) = PurchasesResult.pending()
    // An offering that fails to load resolves as `null`, as in react-native-purchases.
    CommonFunctionality.getCurrentOffering(forPlacement: placementIdentifier) { offering, _ in
      completion(offering, nil)
    }
    return promise
  }

  static func syncAttributesAndOfferingsIfNeeded() throws -> any Promise<AnyJSON> {
    let (promise, completion) = PurchasesResult.pending()
    CommonFunctionality.syncAttributesAndOfferingsIfNeeded(completion: completion)
    return promise
  }

  static func setAppstackAttributionParams(data: AnyJSON) throws -> any Promise<AnyJSON> {
    let (promise, completion) = PurchasesResult.pending()
    CommonFunctionality.setAppstackAttributionParams(try data.dictionary() ?? [:], completion: completion)
    return promise
  }

  static func getProducts(productIdentifiers: [String], type: String) throws -> any Promise<AnyJSON> {
    let promise = Promise_NitroModules__AnyJSON.pending()
    CommonFunctionality.getProductInfo(productIdentifiers) { products in
      promise.resolve(result: PurchasesResult.success(products))
    }
    return promise
  }

  static func checkTrialOrIntroductoryPriceEligibility(productIdentifiers: [String]) throws -> any Promise<AnyJSON> {
    let promise = Promise_NitroModules__AnyJSON.pending()
    CommonFunctionality.checkTrialOrIntroductoryPriceEligibility(for: productIdentifiers) { eligibility in
      promise.resolve(result: PurchasesResult.success(eligibility))
    }
    return promise
  }

  static func getPromotionalOffer(productIdentifier: String, discountIdentifier: String) throws -> any Promise<AnyJSON> {
    let (promise, completion) = PurchasesResult.pending()
    CommonFunctionality.promotionalOffer(for: productIdentifier, discountIdentifier: discountIdentifier, completion: completion)
    return promise
  }

  static func getEligibleWinBackOffers(productIdentifier: String) throws -> any Promise<AnyJSON> {
    let promise = Promise_NitroModules__AnyJSON.pending()
    CommonFunctionality.eligibleWinBackOffers(for: productIdentifier) { offers, error in
      if let error {
        promise.resolve(result: PurchasesResult.failure(error))
      } else {
        promise.resolve(result: PurchasesResult.success(offers ?? []))
      }
    }
    return promise
  }

  // MARK: Purchases

  static func purchase(options: AnyJSON) throws -> any Promise<AnyJSON> {
    let (promise, completion) = PurchasesResult.pending()
    CommonFunctionality.purchase(options: try options.dictionary() ?? [:], completion: completion)
    return promise
  }

  static func makeDeferredPurchase(callbackId: Double) throws -> any Promise<AnyJSON> {
    guard let startPurchase = PurchasesDelegateBridge.shared.deferredPurchase(callbackId: callbackId) else {
      throw RuntimeError("No promoted purchase is waiting for callback id \(callbackId).")
    }
    let (promise, completion) = PurchasesResult.pending()
    CommonFunctionality.makeDeferredPurchase(startPurchase, completion: completion)
    return promise
  }

  static func restorePurchases() throws -> any Promise<AnyJSON> {
    let (promise, completion) = PurchasesResult.pending()
    CommonFunctionality.restorePurchases(completion: completion)
    return promise
  }

  static func syncPurchases() throws -> any Promise<AnyJSON> {
    let (promise, completion) = PurchasesResult.pending()
    CommonFunctionality.syncPurchases(completion: completion)
    return promise
  }

  static func syncAmazonPurchase(options: AnyJSON) throws -> any Promise<AnyJSON> {
    return PurchasesResult.resolved(PurchasesResult.unsupported("Amazon purchases are only available on Android."))
  }

  static func recordPurchase(productIdentifier: String) throws -> any Promise<AnyJSON> {
    let (promise, completion) = PurchasesResult.pending()
    CommonFunctionality.recordPurchase(productID: productIdentifier, completion: completion)
    return promise
  }

  static func canMakePayments(features: [Double]) throws -> any Promise<AnyJSON> {
    let canMakePayments = CommonFunctionality.canMakePaymentsWithFeatures(features.map { Int($0) })
    return PurchasesResult.resolved(PurchasesResult.success(canMakePayments))
  }

  static func presentCodeRedemptionSheet() throws {
    CommonFunctionality.presentCodeRedemptionSheet()
  }

  static func enableAdServicesAttributionTokenCollection() throws {
    CommonFunctionality.enableAdServicesAttributionTokenCollection()
  }

  static func beginRefundRequestForActiveEntitlement() throws -> any Promise<AnyJSON> {
    let (promise, completion) = refundRequestPending()
    CommonFunctionality.beginRefundRequestForActiveEntitlement(completion: completion)
    return promise
  }

  static func beginRefundRequestForEntitlement(entitlementIdentifier: String) throws -> any Promise<AnyJSON> {
    let (promise, completion) = refundRequestPending()
    CommonFunctionality.beginRefundRequest(entitlementId: entitlementIdentifier, completion: completion)
    return promise
  }

  static func beginRefundRequestForProduct(productIdentifier: String) throws -> any Promise<AnyJSON> {
    let (promise, completion) = refundRequestPending()
    CommonFunctionality.beginRefundRequest(productId: productIdentifier, completion: completion)
    return promise
  }

  static func showManageSubscriptions() throws -> any Promise<AnyJSON> {
    let (promise, completion) = PurchasesResult.pending()
    CommonFunctionality.showManageSubscriptions { error in completion(nil, error) }
    return promise
  }

  static func showInAppMessages(messageTypes: [Double]?) throws -> any Promise<AnyJSON> {
    let promise = Promise_NitroModules__AnyJSON.pending()
    let completion = { promise.resolve(result: PurchasesResult.success(nil)) }
    if let messageTypes {
      let rawValues = Set(messageTypes.map { NSNumber(value: Int($0)) })
      CommonFunctionality.showStoreMessages(forRawValues: rawValues, completion: completion)
    } else {
      CommonFunctionality.showStoreMessages(completion: completion)
    }
    return promise
  }

  static func isWebPurchaseRedemptionURL(url: String) throws -> Bool {
    return CommonFunctionality.isWebPurchaseRedemptionURL(urlString: url)
  }

  static func redeemWebPurchase(url: String) throws -> any Promise<AnyJSON> {
    let (promise, completion) = PurchasesResult.pending()
    CommonFunctionality.redeemWebPurchase(urlString: url, completion: completion)
    return promise
  }

  // MARK: Virtual currencies

  static func getVirtualCurrencies() throws -> any Promise<AnyJSON> {
    let (promise, completion) = PurchasesResult.pending()
    CommonFunctionality.getVirtualCurrencies(completion: completion)
    return promise
  }

  static func getCachedVirtualCurrencies() throws -> AnyJSON {
    return AnyJSON(jsonObject: CommonFunctionality.getCachedVirtualCurrencies())
  }

  static func invalidateVirtualCurrenciesCache() throws {
    CommonFunctionality.invalidateVirtualCurrenciesCache()
  }

  static func spendVirtualCurrencies(amounts: AnyJSON, reference: String?) throws -> any Promise<AnyJSON> {
    let (promise, completion) = PurchasesResult.pending()
    CommonFunctionality.spendVirtualCurrencies(amounts: try amounts.dictionary() ?? [:], reference: reference, completion: completion)
    return promise
  }

  // MARK: Customer attributes

  static func setAttributes(attributes: AnyJSON) throws {
    // `null` values clear their attribute, so they stay in the dictionary as `NSNull`.
    CommonFunctionality.setAttributes(try attributes.jsonObject() as? [String: Any] ?? [:])
  }

  static func setReservedAttribute(attribute: ReservedAttribute, value: String?) throws {
    attribute.set(value)
  }

  static func getAttributesForCurrentUser() throws -> AnyJSON {
    return AnyJSON(jsonObject: CommonFunctionality.getAttributesForCurrentUser())
  }

  static func collectDeviceIdentifiers() throws {
    CommonFunctionality.collectDeviceIdentifiers()
  }

  static func setAppsFlyerConversionData(data: AnyJSON) throws {
    CommonFunctionality.setAppsFlyerConversionData(try data.dictionary())
  }

  // MARK: Ads and paywall analytics

  static func isAdTrackingEnabled() throws -> Bool {
    return CommonFunctionality.adTrackingEnabled
  }

  static func setAdTrackingEnabled(enabled: Bool) throws {
    CommonFunctionality.adTrackingEnabled = enabled
  }

  static func trackAdEvent(event: AdEvent, data: AnyJSON) throws {
    event.track(try data.dictionary() ?? [:])
  }

  static func trackCustomPaywallImpression(data: AnyJSON) throws {
    CommonFunctionality.trackCustomPaywallImpression(try data.dictionary() ?? [:])
  }

  static func getAdRewards(adUnitId: String) throws -> any Promise<AnyJSON> {
    let (promise, completion) = PurchasesResult.pending()
    CommonFunctionality.getAdRewards(adUnitId: adUnitId, completion: completion)
    return promise
  }

  static func generateRewardVerificationToken(impressionId: String) throws -> AnyJSON {
    return AnyJSON(jsonObject: CommonFunctionality.generateRewardVerificationToken(impressionId: impressionId))
  }

  static func pollRewardVerification(clientTransactionId: String, trackingMetadata: AnyJSON) throws -> any Promise<AnyJSON> {
    let (promise, completion) = PurchasesResult.pending()
    CommonFunctionality.pollRewardVerification(
      clientTransactionId: clientTransactionId,
      trackingMetadata: try trackingMetadata.dictionary(),
      completion: completion
    )
    return promise
  }

  // MARK: Helpers

  /// A pending promise for a refund request, resolving `0` on success and `1` when the user cancelled.
  private static func refundRequestPending() -> (any Promise<AnyJSON>, (ErrorContainer?) -> Void) {
    let promise = Promise_NitroModules__AnyJSON.pending()
    return (promise, { error in
      if let error, error.info["userCancelled"] as? Bool != true {
        promise.resolve(result: PurchasesResult.failure(error))
      } else {
        promise.resolve(result: PurchasesResult.success(error == nil ? 0 : 1))
      }
    })
  }
}
