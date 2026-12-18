import type { AnyJSON } from 'nitro-core'

function toJSON(value: unknown): AnyJSON {
  if (value === undefined || value === null || typeof value === 'function') {
    return null
  }
  if (Array.isArray(value)) {
    return value.map(toJSON)
  }
  if (typeof value === 'object') {
    return toJSONRecord(value as Record<string, unknown>)
  }
  if (typeof value === 'number' && !Number.isFinite(value)) {
    return null
  }
  return value as string | number | boolean
}

/**
 * Converts a dictionary without a fixed shape, such as attribution data, to JSON values. `undefined` values and
 * functions are left out, as `JSON.stringify` does.
 */
export function toJSONRecord(record: Record<string, unknown>): Record<string, AnyJSON> {
  const result: Record<string, AnyJSON> = {}
  for (const [key, value] of Object.entries(record)) {
    if (value !== undefined && typeof value !== 'function') {
      result[key] = toJSON(value)
    }
  }
  return result
}
