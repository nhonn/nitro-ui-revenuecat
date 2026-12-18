package com.margelo.nitro.nitrouirevenuecat

/** Reads paywall custom variables from the JavaScript `{ name: string | number | boolean }` map. */
internal object NativeCustomVariables {
  /** The string, number and boolean entries of `values`, or `null` when there are none. */
  fun from(values: Map<*, *>?): Map<String, Any?>? {
    val variables = mutableMapOf<String, Any?>()
    values?.forEach { (key, value) ->
      if (key is String && (value is String || value is Number || value is Boolean)) {
        variables[key] = value
      }
    }
    return variables.takeIf { it.isNotEmpty() }
  }
}
