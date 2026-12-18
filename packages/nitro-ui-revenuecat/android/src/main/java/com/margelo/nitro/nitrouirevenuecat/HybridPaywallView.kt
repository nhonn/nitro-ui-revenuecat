package com.margelo.nitro.nitrouirevenuecat

import androidx.annotation.Keep
import com.facebook.proguard.annotations.DoNotStrip
import com.margelo.nitro.core.callAndForget
import com.margelo.nitro.renderer.AndroidHost
import com.margelo.nitro.renderer.LayoutNode
import com.margelo.nitro.renderer.NativeView
import com.margelo.nitro.renderer.ViewOperations
import com.margelo.nitro.renderer.ViewState
import com.revenuecat.purchases.InternalRevenueCatAPI
import com.revenuecat.purchases.PresentedOfferingContext
import com.revenuecat.purchases.hybridcommon.ui.HybridPurchaseLogicBridge
import com.revenuecat.purchases.ui.revenuecatui.views.OriginalTemplatePaywallFooterView
import com.revenuecat.purchases.ui.revenuecatui.views.PaywallView
import kotlin.math.roundToInt

@Keep
@DoNotStrip
class HybridPaywallView
private constructor(
  private val host: PaywallHostView,
  override val nativeState: ViewState,
) : HybridPaywallViewSpec(), NativeView, ViewOperations by nativeState {
  private var options: NitroPaywallViewOptions? = null
  private var listener: NitroPaywallListener? = null
  private var paywall: PaywallView? = null
  private var footer: OriginalTemplatePaywallFooterView? = null
  private var lastFooterHeight = 0

  init {
    nativeState.bind(this)
  }

  override fun setOptions(options: NitroPaywallViewOptions) {
    val next = options
    val previous = this.options
    this.options = next
    if (previous == null) {
      createContent(next)
    } else {
      update(next, previous)
    }
  }

  override fun setListener(listener: NitroPaywallListener?) {
    this.listener = listener
  }

  private fun createContent(options: NitroPaywallViewOptions) {
    val context = host.context
    val forwarder = PaywallEventForwarder(options.jsResumesPurchase) { listener }
    if (options.footer) {
      val view = OriginalTemplatePaywallFooterView(context)
      view.setPaywallListener(forwarder)
      view.setDismissHandler { listener?.onDismiss?.callAndForget() }
      footer = view
      host.onContentSizeChange = ::updateFooterHeight
      host.setContent(view)
    } else {
      val view = PaywallView(context)
      view.setPaywallListener(forwarder)
      view.setDismissHandler { listener?.onDismiss?.callAndForget() }
      options.customVariables?.let { variables ->
        view.setCustomVariables(variables.mapValues { (_, value) -> value.toCustomVariableValue() })
      }
      if (options.hasPurchaseLogic) {
        view.setPurchaseLogic(HybridPurchaseLogicBridge(onPerformPurchase = ::performPurchase, onPerformRestore = ::performRestore))
      }
      paywall = view
      host.setContent(view)
    }
    update(options, null)
  }

  @OptIn(InternalRevenueCatAPI::class)
  private fun update(options: NitroPaywallViewOptions, previous: NitroPaywallViewOptions?) {
    if (previous == null || options.offeringIdentifier != previous.offeringIdentifier) {
      val identifier = options.offeringIdentifier
      val context =
        identifier?.let {
          options.presentedOfferingContext?.toPresentedOfferingContext() ?: PresentedOfferingContext(identifier)
        }
      paywall?.setOfferingId(identifier, context)
      if (identifier != null && context != null) {
        footer?.setOfferingIdAndPresentedOfferingContext(identifier, context)
      } else {
        // The footer has no setter that takes an identifier without a presented offering context.
        @Suppress("DEPRECATION")
        footer?.setOfferingId(identifier)
      }
    }
    if (options.fontFamily != previous?.fontFamily) {
      options.fontFamily?.takeIf { it.isNotEmpty() }?.let { name -> PaywallFonts.fontProvider(name, host.context.assets) }?.let { provider ->
        paywall?.setFontProvider(provider)
        footer?.setFontProvider(provider)
      }
    }
    if (options.displayCloseButton != previous?.displayCloseButton) {
      paywall?.setDisplayDismissButton(options.displayCloseButton)
    }
  }

  /** Asks JavaScript's purchase logic to buy the package, or fails the request when it cannot. */
  private fun performPurchase(eventData: Map<String, Any?>) {
    val reader = MapReader(eventData)
    val requestId = reader.optionalString(HybridPurchaseLogicBridge.EVENT_KEY_REQUEST_ID) ?: return
    val callback = listener?.onPerformPurchase
    if (callback == null) {
      HybridPurchaseLogicBridge.resolveResult(requestId, HybridPurchaseLogicBridge.RESULT_ERROR, NO_PURCHASE_LOGIC)
      return
    }
    val packageToPurchase =
      try {
        reader.model(HybridPurchaseLogicBridge.EVENT_KEY_PACKAGE_BEING_PURCHASED) { it.toNitroPackage() }
      } catch (error: IllegalStateException) {
        HybridPurchaseLogicBridge.resolveResult(requestId, HybridPurchaseLogicBridge.RESULT_ERROR, error.message)
        return
      }
    callback.callAndForget(packageToPurchase, requestId)
  }

  /** Asks JavaScript's purchase logic to restore, or fails the request when it cannot. */
  private fun performRestore(eventData: Map<String, Any?>) {
    val requestId = MapReader(eventData).optionalString(HybridPurchaseLogicBridge.EVENT_KEY_REQUEST_ID) ?: return
    val callback = listener?.onPerformRestore
    if (callback == null) {
      HybridPurchaseLogicBridge.resolveResult(requestId, HybridPurchaseLogicBridge.RESULT_ERROR, NO_PURCHASE_LOGIC)
      return
    }
    callback.callAndForget(requestId)
  }

  /** Lays the tree out again when the footer's content height changed. */
  private fun updateFooterHeight() {
    val width = host.width
    if (width <= 0) return
    val height = host.contentHeight(width)
    if (height == lastFooterHeight) return
    lastFooterHeight = height
    nativeState.invalidateLayout()
  }

  companion object : HybridPaywallViewSpec.Companion {
    private const val NO_PURCHASE_LOGIC = "The paywall has no purchase logic."

    override fun constructor(): HybridPaywallView {
      val host = PaywallHostView(AndroidHost.context)
      val density = host.resources.displayMetrics.density
      val state =
        ViewState(host) { width, widthMode, height, heightMode ->
          val widthPixels = if (widthMode == LayoutNode.MEASURE_UNDEFINED) 0 else (width * density).roundToInt()
          val contentHeight = host.contentHeight(widthPixels) / density
          val measuredHeight =
            when (heightMode) {
              LayoutNode.MEASURE_EXACTLY -> height
              LayoutNode.MEASURE_AT_MOST -> minOf(contentHeight, height)
              else -> contentHeight
            }
          LayoutNode.measuredSize(if (widthMode == LayoutNode.MEASURE_UNDEFINED) 0f else width, measuredHeight)
        }
      return HybridPaywallView(host, state)
    }
  }
}
