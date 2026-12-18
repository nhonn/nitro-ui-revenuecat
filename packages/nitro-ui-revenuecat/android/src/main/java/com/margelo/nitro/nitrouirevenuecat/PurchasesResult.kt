package com.margelo.nitro.nitrouirevenuecat

import com.margelo.nitro.core.AnyJSON
import com.margelo.nitro.core.Promise
import com.revenuecat.purchases.PurchasesError
import com.revenuecat.purchases.PurchasesErrorCode
import com.revenuecat.purchases.hybridcommon.ErrorContainer
import com.revenuecat.purchases.hybridcommon.OnNullableResult
import com.revenuecat.purchases.hybridcommon.OnResult
import com.revenuecat.purchases.hybridcommon.mappers.map

/** Builds the `{ result }` and `{ error }` envelopes that `NativePurchases` promises resolve with. */
internal object PurchasesResult {
  fun success(value: Any?): AnyJSON = AnyJSON.from(mapOf("result" to value))

  fun failure(error: ErrorContainer): AnyJSON = AnyJSON.from(mapOf("error" to payload(error)))

  /** The `{ code, message, info }` value of an error envelope, also sent to authentication error listeners. */
  fun payload(error: ErrorContainer): Map<String, Any?> =
    mapOf("code" to error.code, "message" to error.message, "info" to error.info)

  /** A failure for an API this platform does not offer. */
  fun unsupported(message: String): AnyJSON =
    failure(PurchasesError(PurchasesErrorCode.UnsupportedError, message).map())

  fun resolved(envelope: AnyJSON): Promise<AnyJSON> = Promise.resolved(envelope)

  /** A pending promise and the purchases-hybrid-common result callback that settles it. */
  fun pending(): Pair<Promise<AnyJSON>, OnResult> {
    val promise = Promise<AnyJSON>()
    return promise to
      object : OnResult {
        override fun onReceived(map: Map<String, *>) = promise.resolve(success(map))

        override fun onError(errorContainer: ErrorContainer) = promise.resolve(failure(errorContainer))
      }
  }

  /** Like [pending], for callbacks that can receive `null`. */
  fun pendingNullable(): Pair<Promise<AnyJSON>, OnNullableResult> {
    val promise = Promise<AnyJSON>()
    return promise to
      object : OnNullableResult {
        override fun onReceived(map: Map<String, *>?) = promise.resolve(success(map))

        override fun onError(errorContainer: ErrorContainer) = promise.resolve(failure(errorContainer))
      }
  }
}
