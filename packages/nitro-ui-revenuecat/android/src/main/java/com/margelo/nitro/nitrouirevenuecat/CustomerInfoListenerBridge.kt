package com.margelo.nitro.nitrouirevenuecat

import android.util.Log
import com.margelo.nitro.core.Callback
import com.margelo.nitro.core.callAndForget
import com.revenuecat.purchases.CustomerInfo
import com.revenuecat.purchases.hybridcommon.mappers.mapAsync
import com.revenuecat.purchases.interfaces.UpdatedCustomerInfoListener

/** Forwards the shared `Purchases` instance's customer info updates to the JavaScript listener. */
internal object CustomerInfoListenerBridge : UpdatedCustomerInfoListener {
  var listener: Callback<(customerInfo: NitroCustomerInfo) -> Unit>? = null

  override fun onReceived(customerInfo: CustomerInfo) {
    val listener = listener ?: return
    customerInfo.mapAsync { map ->
      val decoded =
        try {
          MapReader(map).toNitroCustomerInfo()
        } catch (error: IllegalStateException) {
          Log.w("NitroUiRevenuecat", "Skipped a customer info update it could not read.", error)
          return@mapAsync
        }
      listener.callAndForget(decoded)
    }
  }
}
