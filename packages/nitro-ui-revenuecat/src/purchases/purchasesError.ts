import {
  normalizePurchasesError,
  type PurchasesError,
} from '@revenuecat/purchases-typescript-internal'
import type { NitroPurchasesError } from '../specs/models/NitroPurchasesError'

/**
 * Creates the `PurchasesError` for a native error: an `Error` carrying `code`, `readableErrorCode`,
 * `underlyingErrorMessage`, `userCancelled` and `userInfo`, as in react-native-purchases. `normalizePurchasesError`
 * derives `userCancelled` from the code.
 */
export function toPurchasesError(error: NitroPurchasesError): PurchasesError & Error {
  const purchasesError = Object.assign(new Error(error.message), {
    code: String(error.code),
    userInfo: {
      code: error.code,
      message: error.message,
      readableErrorCode: error.readableErrorCode,
      readable_error_code: error.readableErrorCode,
      underlyingErrorMessage: error.underlyingErrorMessage,
    },
  })
  const normalized = normalizePurchasesError(purchasesError)
  if (!isPurchasesError(normalized)) {
    throw new Error(`Native error ${error.code} could not be read as a PurchasesError.`)
  }
  return normalized
}

/** Whether `value` is an `Error` that `normalizePurchasesError` filled in, which sets `userCancelled` last. */
function isPurchasesError(value: unknown): value is PurchasesError & Error {
  return (
    value instanceof Error && 'userCancelled' in value && typeof value.userCancelled === 'boolean'
  )
}

/**
 * Runs a native operation that reports through an `onSuccess` and an `onError` callback, and resolves with its
 * converted value or rejects with its `PurchasesError`.
 */
export function nativeCall<Value>(
  start: (onSuccess: (value: Value) => void, onError: (error: NitroPurchasesError) => void) => void,
): Promise<Value>
export function nativeCall<Value, Result>(
  start: (onSuccess: (value: Value) => void, onError: (error: NitroPurchasesError) => void) => void,
  convert: (value: Value) => Result,
): Promise<Result>
export function nativeCall<Value, Result>(
  start: (onSuccess: (value: Value) => void, onError: (error: NitroPurchasesError) => void) => void,
  convert?: (value: Value) => Result,
): Promise<Value | Result> {
  return new Promise((resolve, reject) => {
    start(
      (value) => {
        try {
          resolve(convert === undefined ? value : convert(value))
        } catch (error) {
          reject(error instanceof Error ? error : new Error(String(error)))
        }
      },
      (error) => reject(toPurchasesError(error)),
    )
  })
}
