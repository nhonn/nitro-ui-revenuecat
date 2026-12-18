package com.margelo.nitro.nitrouirevenuecat

import androidx.annotation.Keep
import com.facebook.proguard.annotations.DoNotStrip
import android.util.Log
import com.margelo.nitro.core.Promise
import com.margelo.nitro.core.callAndForget
import com.margelo.nitro.renderer.AndroidHost
import com.revenuecat.purchases.PresentedOfferingContext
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

    override fun presentPaywall(options: NitroPresentPaywallOptions, listener: NitroPaywallListener?): Promise<NitroPaywallResult> {
      val offeringIdentifier = options.offeringIdentifier
      val paywallSource =
        if (offeringIdentifier != null) {
          PaywallSource.OfferingIdentifierWithPresentedOfferingContext(
            offeringIdentifier,
            options.presentedOfferingContext?.toPresentedOfferingContext()
              ?: PresentedOfferingContext(offeringIdentifier),
          )
        } else {
          PaywallSource.DefaultOffering
        }
      val activity = AndroidHost.activity
      val promise = Promise<NitroPaywallResult>()
      presentPaywallFromFragment(
        activity,
        PresentPaywallOptions(
          paywallResultListener =
            object : PaywallResultListener {
              override fun onPaywallResult(paywallResult: String) =
                promise.resolve(NitroPaywallResult.fromString(paywallResult) ?: NitroPaywallResult.ERROR)
            },
          paywallSource = paywallSource,
          requiredEntitlementIdentifier = options.requiredEntitlementIdentifier,
          shouldDisplayDismissButton = options.displayCloseButton,
          fontFamily = options.fontName?.let { name -> PaywallFonts.paywallFontFamily(name, activity.assets) },
          customVariables = options.customVariables?.mapValues { (_, value) -> value.rawValue },
          paywallListener =
            listener?.let { PaywallEventForwarder(jsResumesPurchase = it.onPurchasePackageInitiated != null) { it } },
        ),
      )
      return promise
    }

    override fun resumePurchasePackageInitiated(requestId: String, shouldProceed: Boolean) =
      PaywallListenerWrapper.resumePurchasePackageInitiated(requestId, shouldProceed)

    override fun resolvePurchaseLogicResult(
      requestId: String,
      purchaseLogicResult: NitroPurchaseLogicResult,
      errorMessage: String?,
    ) = HybridPurchaseLogicBridge.resolveResult(requestId, purchaseLogicResult.stringValue, errorMessage)

    // MARK: Customer Center

    override fun presentCustomerCenter(listener: NitroCustomerCenterListener?): Promise<Unit> {
      val promise = Promise<Unit>()
      CustomerCenterPresentation.present(
        AndroidHost.activity,
        listener?.let { CustomerCenterEventForwarder { it } },
      ) { promise.resolve(Unit) }
      return promise
    }

    // MARK: Checkpoints

    override fun checkpoint(options: NitroCheckpointOptions) {
      val listener =
        object : CheckpointListener {
          override fun onCheckpointPassed(result: Map<String, Any?>) {
            val checkpointResult =
              try {
                MapReader(result).toNitroCheckpointResult()
              } catch (error: IllegalStateException) {
                options.onError.callAndForget("UNREADABLE_RESULT", "Could not read the checkpoint's result: ${error.message}")
                return
              }
            options.onPassed.callAndForget(checkpointResult)
          }

          override fun onCheckpointError(code: String, message: String) = options.onError.callAndForget(code, message)

          override fun onPaywallPresentationRequested(requestId: String, params: Map<String, Any?>) {
            val callback = options.onPaywallPresentationRequested ?: return
            val presentationParams =
              try {
                MapReader(params).toNitroPaywallPresentationParams()
              } catch (error: IllegalStateException) {
                Log.w(TAG, "Could not read a checkpoint paywall presentation.", error)
                commonCompletePaywallPresentation(requestId, NitroPaywallPresentationResult.NAVIGATED_BACK.stringValue)
                return
              }
            callback.callAndForget(requestId, presentationParams)
          }

          override fun onErrorDialogRequested(requestId: String, error: Map<String, Any?>) {
            val callback = options.onErrorDialogRequested ?: return
            val checkpointError =
              try {
                MapReader(error).toNitroCheckpointError()
              } catch (decodingError: IllegalStateException) {
                Log.w(TAG, "Could not read a checkpoint error.", decodingError)
                commonResolveErrorDialog(requestId, null)
                return
              }
            callback.callAndForget(requestId, checkpointError)
          }
        }
      commonPresentCheckpoint(
        identifier = options.identifier,
        callId = options.callId,
        customVariables = options.customVariables?.mapValues { (_, value) -> value.rawValue },
        presentationMode = options.presentationMode.stringValue,
        useCustomPaywallPresenter = options.onPaywallPresentationRequested != null,
        hasErrorDialogFactory = options.onErrorDialogRequested != null,
        listener = listener,
      )
    }

    override fun resolveErrorDialog(requestId: String, outcome: NitroErrorDialogOutcome) =
      commonResolveErrorDialog(requestId, outcome.toMap())

    override fun completePaywallPresentation(requestId: String, presentationResult: NitroPaywallPresentationResult) =
      commonCompletePaywallPresentation(requestId, presentationResult.stringValue)

    override fun detachPaywallPresenter(callId: String, activeRequestId: String?) =
      commonDetachCheckpoint(callId, activeRequestId)

    override fun detachErrorDialogFactory(callId: String) = commonCancelErrorDialogs(callId)

    private const val TAG = "NitroUiRevenuecat"
  }
}
