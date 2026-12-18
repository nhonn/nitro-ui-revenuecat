---
title: Quick start
description: Fetch offerings, sell a package and unlock an entitlement.
---

# Quick start

This page sells the first package of your current offering and unlocks a `pro` entitlement. It assumes you [configured](./configuration.md) the SDK and set up an offering in the RevenueCat dashboard.

## 1. Read the customer's entitlements

```ts
import { Purchases, type CustomerInfo } from 'nitro-ui-revenuecat'

const isPro = (customerInfo: CustomerInfo) => 'pro' in customerInfo.entitlements.active

const customerInfo = await Purchases.getCustomerInfo()
setPro(isPro(customerInfo))

// Called whenever the entitlements change: a purchase, a restore, a renewal or an expiry.
Purchases.addCustomerInfoUpdateListener((info) => setPro(isPro(info)))
```

## 2. Show the offering

```ts
const offerings = await Purchases.getOfferings()
const packages = offerings.current?.availablePackages ?? []

for (const aPackage of packages) {
  console.log(aPackage.identifier, aPackage.product.title, aPackage.product.priceString)
}
```

## 3. Sell a package

```ts
import { Purchases, type PurchasesError, type PurchasesPackage } from 'nitro-ui-revenuecat'

async function buy(aPackage: PurchasesPackage) {
  try {
    const { customerInfo } = await Purchases.purchasePackage(aPackage)
    setPro(isPro(customerInfo))
  } catch (error) {
    if ((error as PurchasesError).userCancelled) return
    showError(error)
  }
}
```

## 4. Or let RevenueCat draw the paywall

Instead of steps 2 and 3, present the paywall you designed in the dashboard, only when the user lacks `pro`:

```ts
import { PAYWALL_RESULT, RevenueCatUI } from 'nitro-ui-revenuecat'

const result = await RevenueCatUI.presentPaywallIfNeeded({ requiredEntitlementIdentifier: 'pro' })
if (result === PAYWALL_RESULT.PURCHASED || result === PAYWALL_RESULT.RESTORED) {
  // The update listener has already received the new CustomerInfo.
}
```

## 5. Offer a restore

App Review requires a way to restore purchases:

```ts
const customerInfo = await Purchases.restorePurchases()
setPro(isPro(customerInfo))
```

## Next

- [Purchases](../guides/purchases.md): products, promotional and win-back offers, upgrades on Google Play.
- [Paywalls](../guides/paywalls.mdx): presented and embedded paywalls, custom variables and fonts.
- [Errors](../guides/errors.md): what each error code means and what to do about it.
