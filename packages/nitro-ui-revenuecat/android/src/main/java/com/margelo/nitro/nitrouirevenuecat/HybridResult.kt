package com.margelo.nitro.nitrouirevenuecat

import com.margelo.nitro.core.Callback
import com.margelo.nitro.core.callAndForget
import com.revenuecat.purchases.PurchasesErrorCode
import com.revenuecat.purchases.hybridcommon.ErrorContainer
import com.revenuecat.purchases.hybridcommon.OnNullableResult
import com.revenuecat.purchases.hybridcommon.OnResult

/** Adapts purchases-hybrid-common result callbacks to a Nitro method's `onSuccess` and `onError` callbacks. */
internal object HybridResult {
  /**
   * A result callback that decodes the result map with [decode]. A result it cannot decode is reported as an error,
   * because the operation's outcome cannot be delivered.
   */
  fun <T> decoding(
    decode: (MapReader) -> T,
    onSuccess: Callback<(T) -> Unit>,
    onError: Callback<(NitroPurchasesError) -> Unit>,
  ): OnResult =
    object : OnResult {
      override fun onReceived(map: Map<String, *>) = deliver({ decode(MapReader(map)) }, onSuccess, onError)

      override fun onError(errorContainer: ErrorContainer) = onError.callAndForget(errorContainer.toNitroPurchasesError())
    }

  /** Like [decoding], for results that can be absent. */
  fun <T : Any> nullableDecoding(
    decode: (MapReader) -> T,
    onSuccess: Callback<(T?) -> Unit>,
    onError: Callback<(NitroPurchasesError) -> Unit>,
  ): OnNullableResult =
    object : OnNullableResult {
      override fun onReceived(map: Map<String, *>?) = deliver({ map?.let { decode(MapReader(it)) } }, onSuccess, onError)

      override fun onError(errorContainer: ErrorContainer) = onError.callAndForget(errorContainer.toNitroPurchasesError())
    }

  /** Calls [onSuccess] with the value [make] returns, or [onError] when it throws. */
  fun <T> deliver(
    make: () -> T,
    onSuccess: Callback<(T) -> Unit>,
    onError: Callback<(NitroPurchasesError) -> Unit>,
  ) {
    val value =
      try {
        make()
      } catch (error: IllegalStateException) {
        onError.callAndForget(
          PurchasesErrorCode.UnknownError.toNitroPurchasesError("Could not read the RevenueCat SDK's result: ${error.message}"),
        )
        return
      }
    onSuccess.callAndForget(value)
  }
}
