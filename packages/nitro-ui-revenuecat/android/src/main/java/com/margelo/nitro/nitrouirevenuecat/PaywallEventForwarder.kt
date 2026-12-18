package com.margelo.nitro.nitrouirevenuecat

import com.margelo.nitro.core.AnyJSON
import com.revenuecat.purchases.hybridcommon.ui.PaywallListenerWrapper

/** Forwards one paywall's events to JavaScript, named after react-native-purchases-ui's callbacks. */
internal class PaywallEventForwarder(
  private val jsResumesPurchase: Boolean,
  private val emit: (AnyJSON) -> Unit,
) : PaywallListenerWrapper() {
  override fun onPurchaseStarted(rcPackage: Map<String, Any?>) =
    emit(UIEvent.make("onPurchaseStarted", mapOf("packageBeingPurchased" to rcPackage)))

  override fun onPurchaseCompleted(customerInfo: Map<String, Any?>, storeTransaction: Map<String, Any?>) =
    emit(UIEvent.make("onPurchaseCompleted", mapOf("customerInfo" to customerInfo, "storeTransaction" to storeTransaction)))

  override fun onPurchaseError(error: Map<String, Any?>) = emit(UIEvent.make("onPurchaseError", mapOf("error" to error)))

  override fun onPurchaseCancelled() = emit(UIEvent.make("onPurchaseCancelled"))

  override fun onRestoreStarted() = emit(UIEvent.make("onRestoreStarted"))

  override fun onRestoreCompleted(customerInfo: Map<String, Any?>) =
    emit(UIEvent.make("onRestoreCompleted", mapOf("customerInfo" to customerInfo)))

  override fun onRestoreError(error: Map<String, Any?>) = emit(UIEvent.make("onRestoreError", mapOf("error" to error)))

  override fun onPurchasePackageInitiated(rcPackage: Map<String, Any?>, requestId: String) {
    if (!jsResumesPurchase) {
      super.onPurchasePackageInitiated(rcPackage, requestId)
      return
    }
    emit(UIEvent.make("onPurchasePackageInitiated", mapOf("packageBeingPurchased" to rcPackage, "requestId" to requestId)))
  }

  override fun onWebCheckoutOpened() = emit(UIEvent.make("onWebCheckoutOpened"))

  override fun onUrlOpened(url: String) = emit(UIEvent.make("onUrlOpened", mapOf("url" to url)))

  override fun onInteraction(event: Map<String, Any>) = emit(UIEvent.make("onInteraction", mapOf("interaction" to event)))
}
