/** A value for a paywall custom variable. Create one with {@link CustomVariableValue}'s helpers. */
export type CustomVariableValue =
  | { readonly type: 'string'; readonly value: string }
  | { readonly type: 'number'; readonly value: number }
  | { readonly type: 'boolean'; readonly value: boolean }

/** Creates {@link CustomVariableValue}s. */
export const CustomVariableValue = {
  string: (value: string): CustomVariableValue => ({ type: 'string', value }),
  number: (value: number): CustomVariableValue => ({ type: 'number', value }),
  boolean: (value: boolean): CustomVariableValue => ({ type: 'boolean', value }),
} as const

/** Values for the custom variables a paywall's text refers to, by name. */
export type CustomVariables = { [key: string]: CustomVariableValue }

/** Custom variables as the native SDKs take them. */
export type NativeCustomVariables = { [key: string]: string | number | boolean }

/** Converts custom variables for the native SDKs, skipping non-finite numbers. */
export function convertCustomVariablesToNativeMap(
  customVariables: CustomVariables | undefined,
): NativeCustomVariables | undefined {
  if (!customVariables) {
    return undefined
  }
  const result: NativeCustomVariables = {}
  for (const [key, variable] of Object.entries(customVariables)) {
    if (variable.type === 'number' && !Number.isFinite(variable.value)) {
      console.warn(
        `[RevenueCatUI] Custom variable '${key}' has non-finite number value (${variable.value}). Skipping.`,
      )
      continue
    }
    result[key] = variable.value
  }
  return result
}

/** @deprecated Use {@link convertCustomVariablesToNativeMap} instead. */
export const convertCustomVariablesToStringMap = convertCustomVariablesToNativeMap

/** Converts native custom variables back to {@link CustomVariables}, skipping other types. */
export function customVariablesFromNativeMap(
  values: Record<string, unknown> | null | undefined,
): CustomVariables {
  const result: CustomVariables = {}
  for (const [key, value] of Object.entries(values ?? {})) {
    if (typeof value === 'string') {
      result[key] = CustomVariableValue.string(value)
    } else if (typeof value === 'number') {
      result[key] = CustomVariableValue.number(value)
    } else if (typeof value === 'boolean') {
      result[key] = CustomVariableValue.boolean(value)
    }
  }
  return result
}
