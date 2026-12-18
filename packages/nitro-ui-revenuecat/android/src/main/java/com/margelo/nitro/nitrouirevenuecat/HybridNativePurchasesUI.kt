package com.margelo.nitro.nitrouirevenuecat

import androidx.annotation.Keep
import com.facebook.proguard.annotations.DoNotStrip
import com.margelo.nitro.core.AnyJSON
import com.margelo.nitro.core.Callback
import com.margelo.nitro.core.Promise
import com.margelo.nitro.core.callAndForget
import com.margelo.nitro.renderer.AndroidHost
import com.revenuecat.purchases.hybridcommon.ui.CheckpointListener
import com.revenuecat.purchases.hybridcommon.ui.HybridPurchaseLogicBridge
import com.revenuecat.purchases.hybridcommon.ui.PaywallListenerWrapper
import com.revenuecat.purchases.hybridcommon.ui.PaywallResultListener
import com.revenuecat.purchases.hybridcommon.ui.PaywallSource
import com.revenuecat.purchases.hybridcommon.ui.PresentPaywallOptions
import com.revenuecat.purchases.hybridcommon.ui.presentPaywallFromFragment
import com.revenuecat.purchases.hybridcommon.ui.cancelErrorDialogs as commonCancelErrorDialogs
import com.revenuecat.purchases.hybridcommon.ui.completePaywallPresentation as commonCompletePaywallPresentation
import com.revenuecat.purchases.hybridcommon.ui.detachCheckpoint as commonDetachCheckpoint
import com.revenuecat.purchases.hybridcommon.ui.presentCheckpoint as commonPresentCheckpoint
import com.revenuecat.purchases.hybridcommon.ui.resolveErrorDialog as commonResolveErrorDialog

@Keep
@DoNotStrip
class HybridNativePurchasesUI : HybridNativePurchasesUISpec() {
  companion object : HybridNativePurchasesUISpec.Companion {
    // MARK: Paywalls

    override fun presentPaywall(options: AnyJSON, onEvent: Callback<(event: AnyJSON) -> Unit>?): Promise<String> {
      val values = options.toMap(dropNulls = true).orEmpty()
      val offeringIdentifier = values["offeringIdentifier"] as? String
      val paywallSource =
        if (offeringIdentifier != null) {
          PaywallSource.OfferingIdentifierWithPresentedOfferingContext(
            offeringIdentifier,
            PresentedOfferingContextValues.toContext(offeringIdentifier, values["presentedOfferingContext"] as? Map<*, *>),
          )
        } else {
          PaywallSource.DefaultOffering
        }
      val activity = AndroidHost.activity
      val promise = Promise<String>()
      presentPaywallFromFragment(
        activity,
        PresentPaywallOptions(
          paywallResultListener =
            object : PaywallResultListener {
              override fun onPaywallResult(paywallResult: String) = promise.resolve(paywallResult)
            },
          paywallSource = paywallSource,
          requiredEntitlementIdentifier = values["requiredEntitlementIdentifier"] as? String,
          shouldDisplayDismissButton = values["displayCloseButton"] as? Boolean,
          fontFamily = (values["fontName"] as? String)?.let { name -> PaywallFonts.paywallFontFamily(name, activity.assets) },
          customVariables = NativeCustomVariables.from(values["customVariables"] as? Map<*, *>),
          paywallListener =
            onEvent?.let { onEvent ->
              PaywallEventForwarder(values["jsResumesPurchase"] as? Boolean ?: false) { event ->
                onEvent.callAndForget(event)
              }
            },
        ),
      )
      return promise
    }

    override fun resumePurchasePackageInitiated(requestId: String, shouldProceed: Boolean) =
      PaywallListenerWrapper.resumePurchasePackageInitiated(requestId, shouldProceed)

    override fun resolvePurchaseLogicResult(requestId: String, purchaseLogicResult: String, errorMessage: String?) =
      HybridPurchaseLogicBridge.resolveResult(requestId, purchaseLogicResult, errorMessage)

    // MARK: Customer Center

    override fun presentCustomerCenter(options: AnyJSON, onEvent: Callback<(event: AnyJSON) -> Unit>?): Promise<Unit> {
      val promise = Promise<Unit>()
      CustomerCenterPresentation.present(
        AndroidHost.activity,
        onEvent?.let { onEvent -> CustomerCenterEventForwarder { event -> onEvent.callAndForget(event) } },
      ) { promise.resolve(Unit) }
      return promise
    }

    // MARK: Checkpoints

    override fun checkpoint(
      identifier: String,
      callId: String,
      customVariables: AnyJSON,
      presentationMode: String,
      hasErrorDialogFactory: Boolean,
      useCustomPresenter: Boolean,
      onEvent: Callback<(event: AnyJSON) -> Unit>,
    ) {
      val listener =
        object : CheckpointListener {
          override fun onCheckpointPassed(result: Map<String, Any?>) =
            onEvent.callAndForget(UIEvent.make("passed", mapOf("result" to result)))

          override fun onCheckpointError(code: String, message: String) =
            onEvent.callAndForget(UIEvent.make("error", mapOf("code" to code, "message" to message)))

          override fun onPaywallPresentationRequested(requestId: String, params: Map<String, Any?>) =
            onEvent.callAndForget(UIEvent.make("paywallPresentation", mapOf("requestId" to requestId, "params" to params)))

          override fun onErrorDialogRequested(requestId: String, error: Map<String, Any?>) =
            onEvent.callAndForget(UIEvent.make("errorDialogRequested", mapOf("requestId" to requestId, "error" to error)))
        }
      commonPresentCheckpoint(
        identifier = identifier,
        callId = callId,
        customVariables = customVariables.toMap(dropNulls = true),
        presentationMode = presentationMode,
        useCustomPaywallPresenter = useCustomPresenter,
        hasErrorDialogFactory = hasErrorDialogFactory,
        listener = listener,
      )
    }

    override fun resolveErrorDialog(requestId: String, outcome: AnyJSON) =
      commonResolveErrorDialog(requestId, outcome.toMap(dropNulls = true))

    override fun completePaywallPresentation(requestId: String, presentationResult: String) =
      commonCompletePaywallPresentation(requestId, presentationResult)

    override fun detachPaywallPresenter(callId: String, activeRequestId: String?) =
      commonDetachCheckpoint(callId, activeRequestId)

    override fun detachErrorDialogFactory(callId: String) = commonCancelErrorDialogs(callId)
  }
}
