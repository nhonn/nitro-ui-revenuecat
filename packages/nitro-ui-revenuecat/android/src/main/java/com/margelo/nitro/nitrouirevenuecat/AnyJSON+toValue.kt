package com.margelo.nitro.nitrouirevenuecat

import com.margelo.nitro.core.AnyJSON
import org.json.JSONArray
import org.json.JSONObject
import org.json.JSONTokener

/**
 * Decodes this JSON to Kotlin values: `Map<String, Any?>`, `List<Any?>`, `String`, `Boolean`, `Int`, `Long`,
 * `Double` or `null`. With [dropNulls], `null` object values and array elements are left out.
 */
internal fun AnyJSON.toValue(dropNulls: Boolean = false): Any? =
  convert(JSONTokener(stringRepresentation).nextValue(), dropNulls)

/** Decodes this JSON to a map, or `null` when it is not an object. */
@Suppress("UNCHECKED_CAST")
internal fun AnyJSON.toMap(dropNulls: Boolean = false): Map<String, Any?>? = toValue(dropNulls) as? Map<String, Any?>

private fun convert(value: Any?, dropNulls: Boolean): Any? =
  when (value) {
    null, JSONObject.NULL -> null
    is JSONObject -> {
      val map = LinkedHashMap<String, Any?>()
      for (key in value.keys()) {
        val element = convert(value.opt(key), dropNulls)
        if (element != null || !dropNulls) map[key] = element
      }
      map
    }
    is JSONArray -> {
      val list = ArrayList<Any?>(value.length())
      for (index in 0 until value.length()) {
        val element = convert(value.opt(index), dropNulls)
        if (element != null || !dropNulls) list.add(element)
      }
      list
    }
    else -> value
  }
