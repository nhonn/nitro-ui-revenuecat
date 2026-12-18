---
title: Errors
description: PurchasesError, error codes, and the errors the SDK throws before calling native code.
---

# Errors

## PurchasesError

Every failed call rejects with a `PurchasesError`, as in `react-native-purchases`. It is an `Error` with:

| Field                    | Description                                                                                       |
| ------------------------ | ------------------------------------------------------------------------------------------------- |
| `code`                   | A `PURCHASES_ERROR_CODE`.                                                                         |
| `message`                | A readable description.                                                                           |
| `readableErrorCode`      | The code's name, such as `PurchaseCancelledError`. Deprecated: read `userInfo.readableErrorCode`. |
| `underlyingErrorMessage` | The store's or the network's own message.                                                         |
| `userCancelled`          | `true` when the user cancelled. Deprecated: compare `code` instead.                               |
| `userInfo`               | `{ readableErrorCode, … }`.                                                                       |

The native SDKs send a typed error model across the bridge, so `code` is always one of the enum's values.

```ts
import { PURCHASES_ERROR_CODE, Purchases, isPurchasesError } from 'nitro-ui-revenuecat'

try {
  await Purchases.purchasePackage(aPackage)
} catch (error) {
  if (!isPurchasesError(error)) throw error
  switch (error.code) {
    case PURCHASES_ERROR_CODE.PURCHASE_CANCELLED_ERROR:
      return
    case PURCHASES_ERROR_CODE.PAYMENT_PENDING_ERROR:
      return showPendingNotice() // Ask to Buy, or a slow payment method
    case PURCHASES_ERROR_CODE.NETWORK_ERROR:
    case PURCHASES_ERROR_CODE.OFFLINE_CONNECTION_ERROR:
      return showRetry()
    default:
      throw error
  }
}
```

## Common codes

| Code                                        | What to do                                                                                           |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `PURCHASE_CANCELLED_ERROR`                  | Nothing: the user closed the store sheet.                                                            |
| `PAYMENT_PENDING_ERROR`                     | Tell the user the purchase is waiting for approval. The update listener reports the result.          |
| `PRODUCT_ALREADY_PURCHASED_ERROR`           | Offer a restore.                                                                                     |
| `PRODUCT_NOT_AVAILABLE_FOR_PURCHASE_ERROR`  | The product is missing from the store, or not approved yet. Check App Store Connect or Play Console. |
| `CONFIGURATION_ERROR`                       | The dashboard and store setup disagree. The debug logs name the problem.                             |
| `INVALID_CREDENTIALS_ERROR`                 | Wrong API key for this platform, or wrong store credentials in the dashboard.                        |
| `NETWORK_ERROR`, `OFFLINE_CONNECTION_ERROR` | Retry later.                                                                                         |
| `RECEIPT_ALREADY_IN_USE_ERROR`              | The store account's purchases belong to another app user ID.                                         |
| `LOG_OUT_ANONYMOUS_USER_ERROR`              | `logOut` was called for an anonymous user.                                                           |
| `TEST_STORE_SIMULATED_PURCHASE_ERROR`       | A Test Store purchase you chose to fail.                                                             |

[RevenueCat's error guide](https://www.revenuecat.com/docs/test-and-launch/errors) covers every code.

## Errors thrown before native code

| Error                                   | When                                                                                      |
| --------------------------------------- | ----------------------------------------------------------------------------------------- |
| `Purchases.UninitializedPurchasesError` | A method that needs a configured SDK ran before `Purchases.configure`.                    |
| `Purchases.UnsupportedPlatformError`    | A method for one platform ran on the other, such as `showManageSubscriptions` on Android. |

Both are also exported directly. Some platform-specific methods resolve without doing anything instead, such as `presentCodeRedemptionSheet` on Android; the [API reference](../api/purchases.md) marks each one.

## Paywalls

`presentPaywall` and `presentPaywallIfNeeded` resolve instead of rejecting: a failed purchase goes to `onPurchaseError`, and the promise resolves with the final `PAYWALL_RESULT` once the paywall closes.
