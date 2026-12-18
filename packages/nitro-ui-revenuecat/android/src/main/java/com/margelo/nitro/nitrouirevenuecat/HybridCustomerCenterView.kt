package com.margelo.nitro.nitrouirevenuecat

import androidx.annotation.Keep
import com.facebook.proguard.annotations.DoNotStrip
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
  private var listener: NitroCustomerCenterListener? = null

  init {
    nativeState.bind(this)
    val view = CustomerCenterView(host.context)
    view.setCustomerCenterListener(CustomerCenterEventForwarder { listener })
    view.setDismissHandler { listener?.onDismiss?.callAndForget() }
    host.setContent(view)
  }

  override fun setShouldShowCloseButton(shouldShowCloseButton: Boolean) {
    // Android's embedded Customer Center has no close button option.
  }

  override fun setListener(listener: NitroCustomerCenterListener?) {
    this.listener = listener
  }

  companion object : HybridCustomerCenterViewSpec.Companion {
    override fun constructor(): HybridCustomerCenterView {
      val host = PaywallHostView(AndroidHost.context)
      return HybridCustomerCenterView(host, ViewState(host))
    }
  }
}
