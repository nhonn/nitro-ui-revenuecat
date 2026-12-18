package com.margelo.nitro.nitrouirevenuecat

import androidx.annotation.Keep
import com.facebook.proguard.annotations.DoNotStrip
import com.margelo.nitro.core.AnyJSON
import com.margelo.nitro.core.Callback
import com.margelo.nitro.core.callAndForget
import com.margelo.nitro.renderer.AndroidHost
import com.margelo.nitro.renderer.LayoutNode
import com.margelo.nitro.renderer.NativeView
import com.margelo.nitro.renderer.ViewOperations
import com.margelo.nitro.renderer.ViewState
import com.revenuecat.purchases.InternalRevenueCatAPI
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
  private var options: PaywallViewOptions? = null
  private var onEvent: Callback<(event: AnyJSON) -> Unit>? = null
  private var paywall: PaywallView? = null
  private var footer: OriginalTemplatePaywallFooterView? = null
  private var lastFooterHeight = 0

  init {
    nativeState.bind(this)
  }

  override fun setOptions(options: AnyJSON) {
    val next = PaywallViewOptions(options.toMap(dropNulls = true).orEmpty())
    val previous = this.options
    this.options = next
    if (previous == null) {
      createContent(next)
    } else {
      update(next, previous)
    }
  }

  override fun setOnEvent(callback: Callback<(event: AnyJSON) -> Unit>?) {
    onEvent = callback
  }

  private fun emit(event: AnyJSON) {
    onEvent?.callAndForget(event)
  }

  private fun createContent(options: PaywallViewOptions) {
    val context = host.context
    val forwarder = PaywallEventForwarder(options.jsResumesPurchase, ::emit)
    if (options.footer) {
      val view = OriginalTemplatePaywallFooterView(context)
      view.setPaywallListener(forwarder)
      view.setDismissHandler { emit(UIEvent.make("onDismiss")) }
      footer = view
      host.onContentSizeChange = ::updateFooterHeight
      host.setContent(view)
    } else {
      val view = PaywallView(context)
      view.setPaywallListener(forwarder)
      view.setDismissHandler { emit(UIEvent.make("onDismiss")) }
      options.customVariables?.let { view.setCustomVariables(CustomVariableValues.from(it)) }
      if (options.hasPurchaseLogic) {
        view.setPurchaseLogic(
          HybridPurchaseLogicBridge(
            onPerformPurchase = { data -> emit(UIEvent.make("onPerformPurchase", data)) },
            onPerformRestore = { data -> emit(UIEvent.make("onPerformRestore", data)) },
          ),
        )
      }
      paywall = view
      host.setContent(view)
    }
    update(options, null)
  }

  @OptIn(InternalRevenueCatAPI::class)
  private fun update(options: PaywallViewOptions, previous: PaywallViewOptions?) {
    if (previous == null || options.offeringIdentifier != previous.offeringIdentifier) {
      paywall?.setOfferingId(options.offeringIdentifier, options.presentedOfferingContext)
      val identifier = options.offeringIdentifier
      val context = options.presentedOfferingContext
      if (identifier != null && context != null) {
        footer?.setOfferingIdAndPresentedOfferingContext(identifier, context)
      } else {
        // The footer has no setter that takes an identifier without a presented offering context.
        @Suppress("DEPRECATION")
        footer?.setOfferingId(identifier)
      }
    }
    if (options.fontFamily != previous?.fontFamily) {
      options.fontFamily?.let { name -> PaywallFonts.fontProvider(name, host.context.assets) }?.let { provider ->
        paywall?.setFontProvider(provider)
        footer?.setFontProvider(provider)
      }
    }
    if (options.displayCloseButton != previous?.displayCloseButton) {
      paywall?.setDisplayDismissButton(options.displayCloseButton)
    }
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
