package com.margelo.nitro.nitrouirevenuecat

/** The custom variable for a string, number or boolean, or `null` for any other value. */
internal fun NitroCustomVariableValue.Companion.fromRawValue(value: Any?): NitroCustomVariableValue? =
  when (value) {
    is String -> NitroCustomVariableValue.Second(value)
    is Boolean -> NitroCustomVariableValue.First(value)
    is Number -> NitroCustomVariableValue.Third(value.toDouble())
    else -> null
  }

/** The string, number or boolean, as purchases-hybrid-common reads custom variables. */
internal val NitroCustomVariableValue.rawValue: Any
  get() = match({ it }, { it }, { it })
