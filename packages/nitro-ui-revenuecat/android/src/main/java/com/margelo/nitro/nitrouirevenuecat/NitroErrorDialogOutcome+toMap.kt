package com.margelo.nitro.nitrouirevenuecat

/** This outcome as `resolveErrorDialog` reads it: `{ type, dialog: { message, buttonTitle } }`. */
internal fun NitroErrorDialogOutcome.toMap(): Map<String, Any?> =
  buildMap {
    put("type", type.stringValue)
    if (type == NitroErrorDialogOutcomeType.SHOW) {
      put("dialog", mapOf("message" to message.orEmpty(), "buttonTitle" to buttonTitle.orEmpty()))
    }
  }
