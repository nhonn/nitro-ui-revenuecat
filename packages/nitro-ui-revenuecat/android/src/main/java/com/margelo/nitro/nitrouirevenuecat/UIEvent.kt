package com.margelo.nitro.nitrouirevenuecat

import com.margelo.nitro.core.AnyJSON

/** Builds the `{ type, ...body }` events the `NativePurchasesUI` bridge and the paywall views send to JavaScript. */
internal object UIEvent {
  fun make(type: String, body: Map<String, Any?> = emptyMap()): AnyJSON = AnyJSON.from(body + ("type" to type))
}
