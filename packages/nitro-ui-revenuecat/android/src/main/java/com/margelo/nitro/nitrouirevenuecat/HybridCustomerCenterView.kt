package com.margelo.nitro.nitrouirevenuecat

import androidx.annotation.Keep
import com.facebook.proguard.annotations.DoNotStrip
import com.margelo.nitro.core.AnyJSON
import com.margelo.nitro.core.Callback
import com.margelo.nitro.core.callAndForget
import com.margelo.nitro.renderer.AndroidHost
import com.margelo.nitro.renderer.NativeView
import com.margelo.nitro.renderer.ViewOperations
import com.margelo.nitro.renderer.ViewState
import com.revenuecat.purchases.ui.revenuecatui.views.CustomerCenterView

@Keep
@DoNotStrip
class HybridCustomerCenterView
private constructor(
  host: PaywallHostView,
  override val nativeState: ViewState,
) : HybridCustomerCenterViewSpec(), NativeView, ViewOperations by nativeState {
  private var onEvent: Callback<(event: AnyJSON) -> Unit>? = null

  init {
    nativeState.bind(this)
    val view = CustomerCenterView(host.context)
    view.setCustomerCenterListener(CustomerCenterEventForwarder { event -> onEvent?.callAndForget(event) })
    view.setDismissHandler { onEvent?.callAndForget(UIEvent.make("onDismiss")) }
    host.setContent(view)
  }

  override fun setOptions(options: AnyJSON) {
    // Android's embedded Customer Center has no close button option.
  }

  override fun setOnEvent(callback: Callback<(event: AnyJSON) -> Unit>?) {
    onEvent = callback
  }

  companion object : HybridCustomerCenterViewSpec.Companion {
    override fun constructor(): HybridCustomerCenterView {
      val host = PaywallHostView(AndroidHost.context)
      return HybridCustomerCenterView(host, ViewState(host))
    }
  }
}
