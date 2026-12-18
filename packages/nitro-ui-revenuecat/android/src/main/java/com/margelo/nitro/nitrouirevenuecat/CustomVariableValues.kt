package com.margelo.nitro.nitrouirevenuecat

import com.revenuecat.purchases.ui.revenuecatui.CustomVariableValue

/** Converts paywall custom variables for embedded paywall views. */
internal object CustomVariableValues {
  fun from(variables: Map<String, Any?>): Map<String, CustomVariableValue> =
    variables.mapNotNull { (key, value) ->
      when (value) {
        is String -> key to CustomVariableValue.String(value)
        is Boolean -> key to CustomVariableValue.Boolean(value)
        is Number -> key to CustomVariableValue.Number(value.toDouble())
        else -> null
      }
    }.toMap()
}
