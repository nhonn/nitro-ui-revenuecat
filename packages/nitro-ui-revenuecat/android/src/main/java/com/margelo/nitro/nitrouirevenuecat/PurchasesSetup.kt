package com.margelo.nitro.nitrouirevenuecat

import com.revenuecat.purchases.Store

/** The configuration `Purchases.configure` sends to native code, after the facade applied its defaults. */
internal class PurchasesSetup(
  private val values: Map<String, Any?>,
) {
  val apiKey: String = requireNotNull(values["apiKey"] as? String) { "configure requires an apiKey string." }
  val appUserID: String? get() = string("appUserID")
  val purchasesAreCompletedBy: String? get() = string("purchasesAreCompletedBy")
  val galaxyBillingMode: String? get() = string("galaxyBillingMode")
  val shouldShowInAppMessagesAutomatically: Boolean? get() = bool("shouldShowInAppMessagesAutomatically")
  val entitlementVerificationMode: String? get() = string("entitlementVerificationMode")
  val pendingTransactionsForPrepaidPlansEnabled: Boolean? get() = bool("pendingTransactionsForPrepaidPlansEnabled")
  val diagnosticsEnabled: Boolean? get() = bool("diagnosticsEnabled")
  val automaticDeviceIdentifierCollectionEnabled: Boolean? get() = bool("automaticDeviceIdentifierCollectionEnabled")
  val deviceIdentifierCollectionMode: String? get() = string("deviceIdentifierCollectionMode")
  val adTrackingEnabled: Boolean? get() = bool("adTrackingEnabled")
  val preferredUILocaleOverride: String? get() = string("preferredUILocaleOverride")
  val iamEnabled: Boolean get() = bool("iamEnabled") ?: false

  val forceAllowTestStoreInReleaseBuilds: Boolean
    get() = (values["dangerousSettings"] as? Map<*, *>)?.get("forceAllowTestStoreInReleaseBuilds") == true

  /** The store to purchase from: `store: "GALAXY"`, then `useAmazon: true`, then Google Play. */
  val store: Store
    get() =
      when {
        string("store") == "GALAXY" -> Store.GALAXY
        bool("useAmazon") == true -> Store.AMAZON
        else -> Store.PLAY_STORE
      }

  private fun string(key: String): String? = values[key] as? String

  private fun bool(key: String): Boolean? = values[key] as? Boolean
}
