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
  const purchasesError = new Error(error.message) as Error & Record<string, unknown>
  purchasesError.code = String(error.code)
  purchasesError.userInfo = {
    code: error.code,
    message: error.message,
    readableErrorCode: error.readableErrorCode,
    readable_error_code: error.readableErrorCode,
    underlyingErrorMessage: error.underlyingErrorMessage,
  }
  return normalizePurchasesError(purchasesError) as PurchasesError & Error
}

/**
 * Runs a native operation that reports through an `onSuccess` and an `onError` callback, and resolves with its
 * converted value or rejects with its `PurchasesError`.
 */
export function nativeCall<Value, Result = Value>(
  start: (onSuccess: (value: Value) => void, onError: (error: NitroPurchasesError) => void) => void,
  convert: (value: Value) => Result = (value) => value as unknown as Result,
): Promise<Result> {
  return new Promise((resolve, reject) => {
    start(
      (value) => {
        try {
          resolve(convert(value))
        } catch (error) {
          reject(error)
        }
      },
      (error) => reject(toPurchasesError(error)),
    )
  })
}
