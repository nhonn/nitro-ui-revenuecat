package com.margelo.nitro.nitrouirevenuecat

import com.margelo.nitro.core.AnyJSON
import com.margelo.nitro.core.Callback
import com.margelo.nitro.core.callAndForget
import com.revenuecat.purchases.CustomerInfo
import com.revenuecat.purchases.hybridcommon.mappers.mapAsync
import com.revenuecat.purchases.interfaces.UpdatedCustomerInfoListener

/** Forwards the shared `Purchases` instance's customer info updates to the JavaScript listener. */
internal object CustomerInfoListenerBridge : UpdatedCustomerInfoListener {
  var listener: Callback<(customerInfo: AnyJSON) -> Unit>? = null

  override fun onReceived(customerInfo: CustomerInfo) {
    val listener = listener ?: return
    customerInfo.mapAsync { map -> listener.callAndForget(AnyJSON.from(map)) }
  }
}
