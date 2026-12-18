import {
  normalizePurchasesError,
  type PurchasesError,
} from '@revenuecat/purchases-typescript-internal'
import type { AnyJSON } from 'nitro-core'

/** The `error` value of a native result envelope, as purchases-hybrid-common's `ErrorContainer` maps it. */
interface NativeErrorPayload {
  code: number | string
  message: string
  info: Record<string, unknown>
}

type NativeResult = { result: unknown } | { error: NativeErrorPayload }

/**
 * Creates the `PurchasesError` for a native error payload: an `Error` carrying `code`, `readableErrorCode`,
 * `underlyingErrorMessage`, `userCancelled` and `userInfo`, as in react-native-purchases.
 */
export function toPurchasesError(payload: unknown): PurchasesError & Error {
  const { code, message, info } = (payload ?? {}) as Partial<NativeErrorPayload>
  const error = new Error(
    typeof message === 'string' ? message : 'Unknown RevenueCat error',
  ) as Error & Record<string, unknown>
  error.code = code === undefined ? undefined : String(code)
  error.userInfo = info ?? {}
  return normalizePurchasesError(error) as PurchasesError & Error
}

/** Resolves with the `result` of a native result envelope, or throws its error as a `PurchasesError`. */
export async function unwrap<T>(envelope: Promise<AnyJSON>): Promise<T> {
  const value = (await envelope) as NativeResult
  if ('error' in value) {
    throw toPurchasesError(value.error)
  }
  return value.result as T
}

/**
 * Converts a JavaScript value to `AnyJSON`, leaving out `undefined` object values and functions
 * the way `JSON.stringify` does.
 */
export function toJSON(value: unknown): AnyJSON {
  if (value === undefined || value === null || typeof value === 'function') {
    return null
  }
  if (Array.isArray(value)) {
    return value.map((element) => toJSON(element))
  }
  if (typeof value === 'object') {
    const result: { [key: string]: AnyJSON } = {}
    for (const [key, element] of Object.entries(value)) {
      if (element !== undefined && typeof element !== 'function') {
        result[key] = toJSON(element)
      }
    }
    return result
  }
  if (typeof value === 'number' && !Number.isFinite(value)) {
    return null
  }
  return value as string | number | boolean
}
