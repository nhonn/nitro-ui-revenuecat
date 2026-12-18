---
title: Purchases
description: Offerings, products, purchases, restores and store offers.
---

# Purchases

## Offerings

Offerings are the products you set up in the RevenueCat dashboard, grouped into packages. Fetch them instead of hard-coding product IDs, so you can change what you sell without a release:

```ts
const offerings = await Purchases.getOfferings()
const current = offerings.current // the offering marked current in the dashboard
const annual = current?.annual // or current?.availablePackages
const holiday = offerings.all['holiday'] // any offering by identifier
```

For [placements](https://www.revenuecat.com/docs/tools/targeting/placements), ask for the offering a placement resolves to:

```ts
const offering = await Purchases.getCurrentOfferingForPlacement('onboarding_end')
```

After setting attributes that targeting depends on, `syncAttributesAndOfferingsIfNeeded()` sends them and fetches the offerings again.

## Products

To read store products directly:

```ts
import { PRODUCT_CATEGORY, Purchases } from 'nitro-ui-revenuecat'

const [lifetime] = await Purchases.getProducts(['lifetime'], PRODUCT_CATEGORY.NON_SUBSCRIPTION)
```

On Android, the second argument selects subscriptions (the default) or one-time products.

`checkTrialOrIntroductoryPriceEligibility(productIds)` tells you, per product, whether the user can still get its free trial or introductory price, so your own paywall can show the right price.

## Purchase

Each purchase resolves with a `MakePurchaseResult`, `{ productIdentifier, customerInfo, transaction }`, and rejects with a [`PurchasesError`](./errors.md):

```ts
await Purchases.purchasePackage(aPackage)
await Purchases.purchaseStoreProduct(product)
await Purchases.purchaseSubscriptionOption(option) // Android only
```

`Purchases.purchase(params)` takes every option in one object, with `itemToPurchase` set to a package, product or subscription option:

```ts
await Purchases.purchase({
  itemToPurchase: aPackage,
  productChangeInfo: {
    oldProductIdentifier: 'monthly',
    replacementMode: STORE_REPLACEMENT_MODE.CHARGE_PRORATED_PRICE,
  },
})
```

### Upgrades and downgrades on Google Play

Google Play changes a subscription in place. Pass the old product and a `STORE_REPLACEMENT_MODE` as `productChangeInfo`: `WITHOUT_PRORATION`, `WITH_TIME_PRORATION`, `CHARGE_FULL_PRICE`, `CHARGE_PRORATED_PRICE` or `DEFERRED`. On the App Store, products in one subscription group replace each other without it.

### Promotional offers (iOS)

```ts
const discount = product.discounts?.[0]
if (discount) {
  const offer = await Purchases.getPromotionalOffer(product, discount)
  if (offer) await Purchases.purchaseDiscountedProduct(product, offer)
}
```

`getPromotionalOffer` resolves `undefined` on Android. `purchaseDiscountedPackage` does the same for a package.

### Win-back offers (iOS 18+)

```ts
const offers = await Purchases.getEligibleWinBackOffersForPackage(aPackage)
if (offers?.length) await Purchases.purchasePackageWithWinBackOffer(aPackage, offers[0])
```

### Purchases promoted on the App Store (iOS)

When the user starts a purchase from your App Store page, the SDK asks first:

```ts
Purchases.addShouldPurchasePromoProductListener(async (deferredPurchase) => {
  await waitUntilOnboardingIsDone()
  const { customerInfo } = await deferredPurchase()
})
```

## Restore and sync

```ts
const customerInfo = await Purchases.restorePurchases()
```

Restores can show a store sign-in, so call `restorePurchases` only from a button the user taps. To send RevenueCat purchases your own code made, without any UI, call `syncPurchases()`, or `syncPurchasesForResult()` to get the updated `CustomerInfo`. Amazon purchases made outside RevenueCat go through `syncAmazonPurchase(options)` on Android.

## Store sheets and messages

| Method                                                   | Description                                                                     |
| -------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `canMakePayments(features?)`                             | Whether the device can pay. On Android, also checks each `BILLING_FEATURE`.     |
| `showManageSubscriptions()`                              | iOS only. The App Store's subscription management sheet.                        |
| `presentCodeRedemptionSheet()`                           | iOS only. The App Store's offer code sheet. No effect on Android.               |
| `beginRefundRequestForActiveEntitlement()`               | iOS 15+. Starts a refund request and resolves a `REFUND_REQUEST_STATUS`.        |
| `beginRefundRequestForEntitlement(e)`, `…ForProduct(id)` | iOS 15+. The same for one entitlement or product.                               |
| `showInAppMessages(types?)`                              | Shows pending store messages, such as billing issues or price increase consent. |

## Web purchases

Redeem a [RevenueCat web purchase](https://www.revenuecat.com/docs/web/web-billing/redemption-links) from a deep link:

```ts
const redemption = await Purchases.parseAsWebPurchaseRedemption(url)
if (redemption) {
  const outcome = await Purchases.redeemWebPurchase(redemption)
  if (outcome.result === WebPurchaseRedemptionResultType.SUCCESS) {
    unlock(outcome.customerInfo)
  }
}
```
