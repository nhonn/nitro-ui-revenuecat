import {
  UninitializedPurchasesError,
  UnsupportedPlatformError,
} from '@revenuecat/purchases-typescript-internal'
import { Platform } from 'nitro-ui-core'
import { NativePurchases } from '../specs/NativePurchases.nitro'

/** Throws `UninitializedPurchasesError` until `Purchases.configure` has run. */
export function throwIfNotConfigured(): void {
  if (!NativePurchases.isConfigured()) {
    throw new UninitializedPurchasesError()
  }
}

/** Throws `UnsupportedPlatformError` unless the app runs on `os`. */
export function throwUnlessPlatform(os: 'ios' | 'android'): void {
  if (Platform.OS !== os) {
    throw new UnsupportedPlatformError()
  }
}
