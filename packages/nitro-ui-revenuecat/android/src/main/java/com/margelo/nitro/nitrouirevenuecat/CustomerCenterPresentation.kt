package com.margelo.nitro.nitrouirevenuecat

import androidx.fragment.app.FragmentActivity
import com.revenuecat.purchases.Purchases
import com.revenuecat.purchases.ui.revenuecatui.customercenter.ShowCustomerCenter
import java.util.UUID

/** Launches the Customer Center activity and reports when it closes. */
internal object CustomerCenterPresentation {
  fun present(
    activity: FragmentActivity,
    forwarder: CustomerCenterEventForwarder?,
    completion: () -> Unit,
  ) {
    // The listener is global on Android: the last presentation's forwarder receives the events.
    Purchases.sharedInstance.customerCenterListener = forwarder
    val key = "nitro-ui-revenuecat-customer-center-${UUID.randomUUID()}"
    var launcher: androidx.activity.result.ActivityResultLauncher<Unit>? = null
    launcher =
      activity.activityResultRegistry.register(key, ShowCustomerCenter()) {
        launcher?.unregister()
        completion()
      }
    launcher.launch(Unit)
  }
}
