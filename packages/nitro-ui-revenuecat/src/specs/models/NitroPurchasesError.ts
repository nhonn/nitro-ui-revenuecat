/** A RevenueCat error, with the fields `PurchasesError` is built from. */
export interface NitroPurchasesError {
  /** The `PURCHASES_ERROR_CODE`. */
  readonly code: number
  readonly message: string
  readonly readableErrorCode: string
  readonly underlyingErrorMessage: string
}
