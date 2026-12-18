package com.margelo.nitro.nitrouirevenuecat

import com.margelo.nitro.core.AnyJSON

/**
 * Reads the typed values of a purchases-hybrid-common map, throwing with the key path when a required value is
 * missing or has the wrong type. `null` reads as absent.
 */
internal class MapReader(
  @PublishedApi internal val values: Map<String, *>,
  @PublishedApi internal val path: String = "",
) {
  // MARK: Scalars

  fun string(key: String): String = required(key, optionalString(key))

  fun optionalString(key: String): String? = optional(key) { value, path -> value as? String ?: mismatch(path, "a string", value) }

  fun double(key: String): Double = required(key, optionalDouble(key))

  fun optionalDouble(key: String): Double? =
    optional(key) { value, path -> (value as? Number)?.toDouble() ?: mismatch(path, "a number", value) }

  fun bool(key: String): Boolean = required(key, optionalBool(key))

  fun optionalBool(key: String): Boolean? = optional(key) { value, path -> value as? Boolean ?: mismatch(path, "a boolean", value) }

  fun strings(key: String): Array<String> = required(key, optionalStrings(key))

  fun optionalStrings(key: String): Array<String>? =
    optional(key) { value, path ->
      list(value, path).mapIndexed { index, element -> element as? String ?: mismatch("$path[$index]", "a string", element) }
        .toTypedArray()
    }

  // MARK: Enums

  /** Reads a string enum, using [fallback] for values this version does not know. */
  fun <T : Any> enumeration(key: String, parse: (String) -> T?, fallback: T? = null): T {
    val string = string(key)
    return parse(string) ?: fallback ?: throw IllegalStateException("${keyPath(key)} has the unknown value \"$string\".")
  }

  /** Reads an optional string enum. Values this version does not know read as absent. */
  fun <T : Any> optionalEnumeration(key: String, parse: (String) -> T?): T? = optionalString(key)?.let(parse)

  /** Reads a numeric enum, using [fallback] for values this version does not know. */
  fun <T : Any> intEnumeration(key: String, parse: (Int) -> T?, fallback: T? = null): T {
    val number = double(key)
    return wholeNumber(number)?.let(parse) ?: fallback
      ?: throw IllegalStateException("${keyPath(key)} has the unknown value $number.")
  }

  /** Reads an optional numeric enum. Values this version does not know read as absent. */
  fun <T : Any> optionalIntEnumeration(key: String, parse: (Int) -> T?): T? =
    optionalDouble(key)?.let(::wholeNumber)?.let(parse)

  // MARK: Models

  fun <T : Any> model(key: String, decode: (MapReader) -> T): T = required(key, optionalModel(key, decode))

  fun <T : Any> optionalModel(key: String, decode: (MapReader) -> T): T? =
    optional(key) { value, path -> decode(reader(value, path)) }

  inline fun <reified T : Any> models(key: String, noinline decode: (MapReader) -> T): Array<T> =
    elements(key) { element -> decode(element) }.toTypedArray()

  inline fun <reified T : Any> optionalModels(key: String, noinline decode: (MapReader) -> T): Array<T>? =
    if (values[key] == null) null else models(key, decode)

  /** Reads an array of models, leaving out the elements [decode] returns `null` for. */
  inline fun <reified T : Any> compactModels(key: String, noinline decode: (MapReader) -> T?): Array<T> =
    elements(key, decode).filterNotNull().toTypedArray()

  fun <T : Any> modelMap(key: String, decode: (MapReader) -> T): Map<String, T> = model(key) { it.entries(decode) }

  /** Reads every value of this map as a model, leaving out `null` values. */
  fun <T : Any> entries(decode: (MapReader) -> T): Map<String, T> =
    buildMap {
      for ((key, value) in this@MapReader.values) {
        if (value != null) put(key, decode(reader(value, keyPath(key))))
      }
    }

  // MARK: Maps

  /** Reads a map of optional strings, such as expiration dates by product identifier. */
  fun optionalStringMap(key: String): Map<String, String?> =
    model(key) { map -> map.values.keys.associateWith { entryKey -> map.optionalString(entryKey) } }

  /** Reads a map without a fixed shape, such as an offering's metadata. */
  fun jsonMap(key: String): Map<String, AnyJSON> = model(key) { map -> map.values.mapValues { (_, value) -> AnyJSON.from(value) } }

  /** Reads paywall custom variables, leaving out values that are not strings, numbers or booleans. */
  fun customVariables(key: String): Map<String, NitroCustomVariableValue> =
    model(key) { map ->
      buildMap {
        for ((entryKey, value) in map.values) {
          NitroCustomVariableValue.fromRawValue(value)?.let { put(entryKey, it) }
        }
      }
    }

  // MARK: Helpers

  @PublishedApi
  internal fun <T> elements(key: String, decode: (MapReader) -> T): List<T> {
    val path = keyPath(key)
    val array = required(key, optional(key) { value, _ -> list(value, path) })
    return array.mapIndexed { index, element -> decode(reader(element, "$path[$index]")) }
  }

  private fun keyPath(key: String): String = if (path.isEmpty()) key else "$path.$key"

  private fun <T> optional(key: String, convert: (Any, String) -> T): T? = values[key]?.let { convert(it, keyPath(key)) }

  private fun <T> required(key: String, value: T?): T = value ?: throw IllegalStateException("${keyPath(key)} is missing.")

  private fun reader(value: Any?, path: String): MapReader {
    val map = value as? Map<*, *> ?: mismatch(path, "an object", value)
    @Suppress("UNCHECKED_CAST")
    return MapReader(map as Map<String, *>, path)
  }

  private fun list(value: Any, path: String): List<*> =
    when (value) {
      is List<*> -> value
      is Array<*> -> value.toList()
      else -> mismatch(path, "an array", value)
    }

  private fun wholeNumber(number: Double): Int? = number.toInt().takeIf { it.toDouble() == number }

  private fun mismatch(path: String, expected: String, value: Any?): Nothing =
    throw IllegalStateException("$path is ${value?.let { it::class.simpleName } ?: "null"}, not $expected.")
}
