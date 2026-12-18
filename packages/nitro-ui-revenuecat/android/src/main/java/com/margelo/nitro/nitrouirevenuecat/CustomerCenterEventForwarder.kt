package com.margelo.nitro.nitrouirevenuecat

import com.margelo.nitro.core.AnyJSON
import com.revenuecat.purchases.hybridcommon.ui.CustomerCenterListenerWrapper

/** Forwards Customer Center events to JavaScript, named after react-native-purchases-ui's callbacks. */
internal class CustomerCenterEventForwarder(private val emit: (AnyJSON) -> Unit) : CustomerCenterListenerWrapper() {
  override fun onFeedbackSurveyCompletedWrapper(feedbackSurveyOptionId: String) =
    emit(UIEvent.make("onFeedbackSurveyCompleted", mapOf("feedbackSurveyOptionId" to feedbackSurveyOptionId)))

  override fun onRestoreCompletedWrapper(customerInfo: Map<String, Any?>) =
    emit(UIEvent.make("onRestoreCompleted", mapOf("customerInfo" to customerInfo)))

  override fun onRestoreFailedWrapper(error: Map<String, Any?>) = emit(UIEvent.make("onRestoreFailed", mapOf("error" to error)))

  override fun onRestoreStartedWrapper() = emit(UIEvent.make("onRestoreStarted"))

  override fun onShowingManageSubscriptionsWrapper() = emit(UIEvent.make("onShowingManageSubscriptions"))

  override fun onManagementOptionSelectedWrapper(action: String, url: String?) =
    emit(UIEvent.make("onManagementOptionSelected", mapOf("option" to action, "url" to url)))

  @Deprecated("Use onCustomActionSelectedWrapper instead.")
  override fun onManagementOptionSelectedWrapper(action: String, customAction: String?, purchaseIdentifier: String?) {
    // onCustomActionSelectedWrapper reports custom actions.
  }

  override fun onCustomActionSelectedWrapper(actionId: String, purchaseIdentifier: String?) =
    emit(UIEvent.make("onCustomActionSelected", mapOf("actionId" to actionId, "purchaseIdentifier" to purchaseIdentifier)))

  override fun onPromotionalOfferSucceededWrapper(
    customerInfo: Map<String, Any?>,
    transaction: Map<String, Any?>,
    offerId: String,
  ) = emit(
    UIEvent.make(
      "onPromotionalOfferSucceeded",
      mapOf("customerInfo" to customerInfo, "transaction" to transaction, "offerId" to offerId),
    ),
  )
}
