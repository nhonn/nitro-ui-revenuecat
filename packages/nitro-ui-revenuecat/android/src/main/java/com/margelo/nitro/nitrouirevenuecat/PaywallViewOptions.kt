package com.margelo.nitro.nitrouirevenuecat

import com.revenuecat.purchases.PresentedOfferingContext

/** The options `RevenueCatUI.Paywall` and the footer paywall pass to `PaywallView.setOptions`. */
internal class PaywallViewOptions(values: Map<String, Any?>) {
  val offeringIdentifier: String?
  val presentedOfferingContext: PresentedOfferingContext?
  val fontFamily: String? = (values["fontFamily"] as? String)?.takeIf { it.isNotEmpty() }
  val displayCloseButton: Boolean = values["displayCloseButton"] as? Boolean ?: false
  val customVariables: Map<String, Any?>? = NativeCustomVariables.from(values["customVariables"] as? Map<*, *>)
  val footer: Boolean = values["footer"] as? Boolean ?: false
  val hasPurchaseLogic: Boolean = values["hasPurchaseLogic"] as? Boolean ?: false
  val jsResumesPurchase: Boolean = values["jsResumesPurchase"] as? Boolean ?: false

  init {
    val offering = values["offering"] as? Map<*, *>
    offeringIdentifier = offering?.get("identifier") as? String
    val firstPackage = (offering?.get("availablePackages") as? List<*>)?.firstOrNull() as? Map<*, *>
    presentedOfferingContext =
      offeringIdentifier?.let { identifier ->
        PresentedOfferingContextValues.toContext(identifier, firstPackage?.get("presentedOfferingContext") as? Map<*, *>)
      }
  }
}
