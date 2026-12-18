---
title: Purchases completed by your app
description: Keep your own StoreKit or Play Billing code and let RevenueCat track it.
---

# Purchases completed by your app

If your app already purchases through StoreKit or Google Play Billing, RevenueCat can track those purchases without making them. RevenueCat calls this mode `MY_APP` (formerly observer mode).

## Configure

```ts
import { PURCHASES_ARE_COMPLETED_BY_TYPE, Purchases, STOREKIT_VERSION } from 'nitro-ui-revenuecat'

Purchases.configure({
  apiKey,
  purchasesAreCompletedBy: {
    type: PURCHASES_ARE_COMPLETED_BY_TYPE.MY_APP,
    storeKitVersion: STOREKIT_VERSION.STOREKIT_2,
  },
})
```

Give the StoreKit version your code uses. `configure` warns when it is `DEFAULT`, and when it disagrees with a top-level `storeKitVersion`.

## Report purchases

- **iOS, StoreKit 2**: after your code finishes a purchase, call `Purchases.recordPurchase(productID)`.
- **Both platforms**: `Purchases.syncPurchases()` sends RevenueCat the purchases it has not seen.

## Paywalls with your purchase code

Pass `purchaseLogic` to `RevenueCatUI.Paywall`. The paywall calls it instead of purchasing through RevenueCat:

```tsx
import { PURCHASE_LOGIC_RESULT, RevenueCatUI, type PurchaseLogic } from 'nitro-ui-revenuecat'

const purchaseLogic: PurchaseLogic = {
  async performPurchase({ packageToPurchase }) {
    const outcome = await myStore.buy(packageToPurchase.product.identifier)
    if (outcome === 'cancelled') return { result: PURCHASE_LOGIC_RESULT.CANCELLATION }
    if (outcome === 'failed') return { result: PURCHASE_LOGIC_RESULT.ERROR }
    return { result: PURCHASE_LOGIC_RESULT.SUCCESS }
  },
  async performRestore() {
    await myStore.restore()
    return { result: PURCHASE_LOGIC_RESULT.SUCCESS }
  },
}

<RevenueCatUI.Paywall purchaseLogic={purchaseLogic} onDismiss={close} />
```

A function that throws reports `ERROR` with the thrown error's message. `purchaseLogic` is read when the paywall is first shown.
