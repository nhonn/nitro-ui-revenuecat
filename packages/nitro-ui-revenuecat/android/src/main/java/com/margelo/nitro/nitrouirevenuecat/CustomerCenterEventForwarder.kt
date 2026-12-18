package com.margelo.nitro.nitrouirevenuecat

import android.util.Log
import com.margelo.nitro.core.callAndForget
import com.revenuecat.purchases.hybridcommon.ui.CustomerCenterListenerWrapper

/**
 * Forwards Customer Center events to its JavaScript listener, named after react-native-purchases-ui's callbacks.
 * [listener] is read when each event arrives, so a view can replace its listener.
 */
internal class CustomerCenterEventForwarder(
  private val listener: () -> NitroCustomerCenterListener?,
) : CustomerCenterListenerWrapper() {
  override fun onFeedbackSurveyCompletedWrapper(feedbackSurveyOptionId: String) {
    listener()?.onFeedbackSurveyCompleted?.callAndForget(feedbackSurveyOptionId)
  }

  override fun onRestoreCompletedWrapper(customerInfo: Map<String, Any?>) {
    val callback = listener()?.onRestoreCompleted ?: return
    decode(customerInfo) { it.toNitroCustomerInfo() }?.let(callback::callAndForget)
  }

  override fun onRestoreFailedWrapper(error: Map<String, Any?>) {
    val callback = listener()?.onRestoreFailed ?: return
    decode(error) { it.toNitroPurchasesError() }?.let(callback::callAndForget)
  }

  override fun onRestoreStartedWrapper() {
    listener()?.onRestoreStarted?.callAndForget()
  }

  override fun onShowingManageSubscriptionsWrapper() {
    listener()?.onShowingManageSubscriptions?.callAndForget()
  }

  override fun onManagementOptionSelectedWrapper(action: String, url: String?) {
    listener()?.onManagementOptionSelected?.callAndForget(action, url)
  }

  @Deprecated("Use onCustomActionSelectedWrapper instead.")
  override fun onManagementOptionSelectedWrapper(action: String, customAction: String?, purchaseIdentifier: String?) {
    // onCustomActionSelectedWrapper reports custom actions.
  }

  override fun onCustomActionSelectedWrapper(actionId: String, purchaseIdentifier: String?) {
    listener()?.onCustomActionSelected?.callAndForget(actionId, purchaseIdentifier)
  }

  override fun onPromotionalOfferSucceededWrapper(
    customerInfo: Map<String, Any?>,
    transaction: Map<String, Any?>,
    offerId: String,
  ) {
    val callback = listener()?.onPromotionalOfferSucceeded ?: return
    val info = decode(customerInfo) { it.toNitroCustomerInfo() } ?: return
    val storeTransaction = decode(transaction) { it.toNitroStoreTransaction() } ?: return
    callback.callAndForget(info, storeTransaction, offerId)
  }

  /** Decodes an event's value, or logs and returns `null` when the SDK sent a value this module cannot read. */
  private fun <T> decode(map: Map<String, *>, decode: (MapReader) -> T): T? =
    try {
      decode(MapReader(map))
    } catch (error: IllegalStateException) {
      Log.w("NitroUiRevenuecat", "Skipped a Customer Center event it could not read.", error)
      null
    }
}
