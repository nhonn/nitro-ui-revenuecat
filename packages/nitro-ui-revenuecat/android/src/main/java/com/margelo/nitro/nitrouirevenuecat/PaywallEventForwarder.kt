package com.margelo.nitro.nitrouirevenuecat

import android.util.Log
import com.margelo.nitro.core.callAndForget
import com.revenuecat.purchases.hybridcommon.ui.PaywallListenerWrapper

/**
 * Forwards one paywall's events to its JavaScript listener, named after react-native-purchases-ui's callbacks.
 * [listener] is read when each event arrives, so a view can replace its listener.
 */
internal class PaywallEventForwarder(
  private val jsResumesPurchase: Boolean,
  private val listener: () -> NitroPaywallListener?,
) : PaywallListenerWrapper() {
  override fun onPurchaseStarted(rcPackage: Map<String, Any?>) {
    val callback = listener()?.onPurchaseStarted ?: return
    decode(rcPackage) { it.toNitroPackage() }?.let(callback::callAndForget)
  }

  override fun onPurchaseCompleted(customerInfo: Map<String, Any?>, storeTransaction: Map<String, Any?>) {
    val callback = listener()?.onPurchaseCompleted ?: return
    val info = decode(customerInfo) { it.toNitroCustomerInfo() } ?: return
    val transaction = decode(storeTransaction) { it.toNitroStoreTransaction() } ?: return
    callback.callAndForget(info, transaction)
  }

  override fun onPurchaseError(error: Map<String, Any?>) {
    val callback = listener()?.onPurchaseError ?: return
    decode(error) { it.toNitroPurchasesError() }?.let(callback::callAndForget)
  }

  override fun onPurchaseCancelled() {
    listener()?.onPurchaseCancelled?.callAndForget()
  }

  override fun onRestoreStarted() {
    listener()?.onRestoreStarted?.callAndForget()
  }

  override fun onRestoreCompleted(customerInfo: Map<String, Any?>) {
    val callback = listener()?.onRestoreCompleted ?: return
    decode(customerInfo) { it.toNitroCustomerInfo() }?.let(callback::callAndForget)
  }

  override fun onRestoreError(error: Map<String, Any?>) {
    val callback = listener()?.onRestoreError ?: return
    decode(error) { it.toNitroPurchasesError() }?.let(callback::callAndForget)
  }

  override fun onPurchasePackageInitiated(rcPackage: Map<String, Any?>, requestId: String) {
    val callback = listener()?.onPurchasePackageInitiated
    val packageBeingPurchased = if (jsResumesPurchase && callback != null) decode(rcPackage) { it.toNitroPackage() } else null
    if (callback == null || packageBeingPurchased == null) {
      super.onPurchasePackageInitiated(rcPackage, requestId)
      return
    }
    callback.callAndForget(packageBeingPurchased, requestId)
  }

  override fun onWebCheckoutOpened() {
    listener()?.onWebCheckoutOpened?.callAndForget()
  }

  override fun onUrlOpened(url: String) {
    listener()?.onUrlOpened?.callAndForget(url)
  }

  override fun onInteraction(event: Map<String, Any>) {
    val callback = listener()?.onInteraction ?: return
    decode(event) { it.toNitroPaywallInteractionEvent() }?.let(callback::callAndForget)
  }

  /** Decodes an event's value, or logs and returns `null` when the SDK sent a value this module cannot read. */
  private fun <T> decode(map: Map<String, *>, decode: (MapReader) -> T): T? =
    try {
      decode(MapReader(map))
    } catch (error: IllegalStateException) {
      Log.w("NitroUiRevenuecat", "Skipped a paywall event it could not read.", error)
      null
    }
}
