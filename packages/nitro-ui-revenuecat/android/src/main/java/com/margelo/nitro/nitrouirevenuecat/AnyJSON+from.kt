package com.margelo.nitro.nitrouirevenuecat

import com.margelo.nitro.core.AnyJSON
import com.revenuecat.purchases.hybridcommon.mappers.convertToJson
import com.revenuecat.purchases.hybridcommon.mappers.convertToJsonArray
import org.json.JSONObject

/**
 * Encodes a purchases-hybrid-common value, such as a mapped dictionary, as JSON.
 * Non-finite numbers become `null`.
 */
@Suppress("UNCHECKED_CAST")
internal fun AnyJSON.Companion.from(value: Any?): AnyJSON =
  AnyJSON(
    when (value) {
      null -> "null"
      is Map<*, *> -> (value as Map<String, *>).convertToJson().toString()
      is List<*> -> value.convertToJsonArray().toString()
      is Array<*> -> value.toList().convertToJsonArray().toString()
      is Set<*> -> value.toList().convertToJsonArray().toString()
      is String -> JSONObject.quote(value)
      is Boolean -> value.toString()
      is Double -> if (value.isFinite()) JSONObject.numberToString(value) else "null"
      is Float -> if (value.isFinite()) JSONObject.numberToString(value) else "null"
      is Number -> JSONObject.numberToString(value)
      else -> JSONObject.quote(value.toString())
    },
  )
