---
title: Customer info
description: Entitlements, the customer info cache and update listeners.
---

# Customer info

`CustomerInfo` is RevenueCat's view of the user: active entitlements, subscriptions, purchases and management URL.

```ts
const customerInfo = await Purchases.getCustomerInfo()
const pro = customerInfo.entitlements.active['pro']
if (pro) {
  console.log(pro.productIdentifier, pro.expirationDate, pro.willRenew)
}
```

Gate features on **entitlements**, not product IDs: an entitlement stays the same when you change the products that grant it.

## Caching

`getCustomerInfo()` returns the cached value when it is fresh and fetches it otherwise, so it is cheap to call often. `invalidateCustomerInfoCache()` drops the cache, so the next call fetches.

## Listen for changes

```ts
const listener = (customerInfo: CustomerInfo) => setPro('pro' in customerInfo.entitlements.active)

Purchases.addCustomerInfoUpdateListener(listener)
// later
Purchases.removeCustomerInfoUpdateListener(listener)
```

The listener runs after purchases, restores, logins, renewals the SDK notices, and changes made by a [paywall](./paywalls.mdx) or the [Customer Center](./customer-center.md). Keep your app's entitlement state in one listener instead of reading results from each call.

In a component:

```tsx
useEffect(() => {
  const listener = (info: CustomerInfo) => setCustomerInfo(info)
  Purchases.addCustomerInfoUpdateListener(listener)
  return () => {
    Purchases.removeCustomerInfoUpdateListener(listener)
  }
}, [])
```

## Other listeners

| Method                                            | Description                                                                                                              |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `addTrackedEventListener(listener)`               | Every event the SDK tracks, such as paywall impressions. Fields are not stable.                                          |
| `addDebugEventListener(listener)`                 | Android only. The SDK's internal debug events.                                                                           |
| `addShouldPurchasePromoProductListener(listener)` | iOS only. Purchases started from the App Store. See [Purchases](./purchases.md#purchases-promoted-on-the-app-store-ios). |

Each has a matching `remove…` method.

## Storefront

`getStorefront()` resolves the store's country, or `null` when the store has not reported it.
