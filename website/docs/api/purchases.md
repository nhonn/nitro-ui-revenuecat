---
title: Purchases
description: Every static method of the Purchases class.
---

# Purchases

```ts
import { Purchases } from 'nitro-ui-revenuecat'
```

A static class with the API of `react-native-purchases`. Its enums are also static members: `Purchases.LOG_LEVEL`, `Purchases.PURCHASES_ERROR_CODE`, `Purchases.PACKAGE_TYPE` and the rest. Every method marked **configured** throws `UninitializedPurchasesError` before [`configure`](../getting-started/configuration.md).

## Configuration

| Method                                   | Returns            | Notes                                          |
| ---------------------------------------- | ------------------ | ---------------------------------------------- |
| `configure(configuration)`               | `void`             | Call once, as early as possible.               |
| `isConfigured()`                         | `Promise<boolean>` |                                                |
| `setLogLevel(level)`                     | `Promise<void>`    |                                                |
| `setLogHandler(handler)`                 | `void`             | Replaces the default console logging.          |
| `setProxyURL(url)`                       | `Promise<void>`    | Before `configure`.                            |
| `setPurchasesAreCompletedBy(type)`       | `Promise<void>`    | Configured.                                    |
| `overridePreferredLocale(locale)`        | `Promise<void>`    | Configured. `null` restores the device locale. |
| `setSimulatesAskToBuyInSandbox(enabled)` | `Promise<void>`    | iOS only; no effect on Android.                |
| `setDebugLogsEnabled(enabled)`           | `Promise<void>`    | Deprecated: use `setLogLevel`.                 |
| `setAllowSharingStoreAccount(allow)`     | `Promise<void>`    | Deprecated: set it in the dashboard.           |

## Listeners

| Method                                                                                    | Notes                                   |
| ----------------------------------------------------------------------------------------- | --------------------------------------- |
| `addCustomerInfoUpdateListener(l)`, `removeCustomerInfoUpdateListener(l)`                 | `remove` returns whether `l` was added. |
| `addShouldPurchasePromoProductListener(l)`, `removeShouldPurchasePromoProductListener(l)` | iOS only.                               |
| `addTrackedEventListener(l)`, `removeTrackedEventListener(l)`                             | Configured.                             |
| `addDebugEventListener(l)`, `removeDebugEventListener(l)`                                 | Configured. Android only.               |
| `addAuthenticationErrorListener(l)`, `removeAuthenticationErrorListener(l)`               | Experimental, with `iamEnabled`.        |
| `addAccessTokenUpdatedListener(l)`, `removeAccessTokenUpdatedListener(l)`                 | Experimental, with `iamEnabled`.        |

## Identity and customer

| Method                          | Returns                       | Notes                     |
| ------------------------------- | ----------------------------- | ------------------------- |
| `getAppUserID()`                | `Promise<string>`             | Configured.               |
| `isAnonymous()`                 | `Promise<boolean>`            | Configured.               |
| `logIn(appUserID)`              | `Promise<LogInResult>`        | Configured.               |
| `logOut()`                      | `Promise<CustomerInfo>`       | Configured.               |
| `logInWithIdentity(credential)` | `Promise<CustomerInfo>`       | Configured. Experimental. |
| `getCurrentAccessToken()`       | `Promise<string \| null>`     | Configured. Experimental. |
| `getCustomerInfo()`             | `Promise<CustomerInfo>`       | Configured.               |
| `invalidateCustomerInfoCache()` | `Promise<void>`               | Configured.               |
| `getStorefront()`               | `Promise<Storefront \| null>` | Configured.               |

## Offerings and products

| Method                                          | Returns                                           | Notes                               |
| ----------------------------------------------- | ------------------------------------------------- | ----------------------------------- |
| `getOfferings()`                                | `Promise<PurchasesOfferings>`                     | Configured.                         |
| `getCurrentOfferingForPlacement(placementId)`   | `Promise<PurchasesOffering \| null>`              | Configured.                         |
| `syncAttributesAndOfferingsIfNeeded()`          | `Promise<PurchasesOfferings>`                     | Configured.                         |
| `getProducts(ids, type?)`                       | `Promise<PurchasesStoreProduct[]>`                | Configured. `type` is Android only. |
| `checkTrialOrIntroductoryPriceEligibility(ids)` | `Promise<{ [productId]: IntroEligibility }>`      | Configured.                         |
| `getPromotionalOffer(product, discount)`        | `Promise<PurchasesPromotionalOffer \| undefined>` | iOS only; `undefined` on Android.   |
| `getEligibleWinBackOffersForProduct(product)`   | `Promise<PurchasesWinBackOffer[] \| undefined>`   | iOS 18+; `undefined` on Android.    |
| `getEligibleWinBackOffersForPackage(aPackage)`  | `Promise<PurchasesWinBackOffer[] \| undefined>`   | iOS 18+; `undefined` on Android.    |

## Purchasing

All resolve `Promise<MakePurchaseResult>` unless noted.

| Method                                                                                                | Notes                                                           |
| ----------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| `purchase(params)`                                                                                    | Every option in one `PurchaseParams` object.                    |
| `purchasePackage(aPackage, upgradeInfo?, productChangeInfo?, googleIsPersonalizedPrice?)`             |                                                                 |
| `purchaseStoreProduct(product, productChangeInfo?, googleIsPersonalizedPrice?)`                       |                                                                 |
| `purchaseSubscriptionOption(option, productChangeInfo?, googleIsPersonalizedPrice?)`                  | Android only.                                                   |
| `purchaseDiscountedProduct(product, offer)`, `purchaseDiscountedPackage(aPackage, offer)`             | iOS only.                                                       |
| `purchaseProductWithWinBackOffer(product, offer)`, `purchasePackageWithWinBackOffer(aPackage, offer)` | iOS 18+.                                                        |
| `purchaseProduct(productId, upgradeInfo?, type?)`                                                     | Deprecated: use `purchaseStoreProduct`.                         |
| `restorePurchases()`                                                                                  | Configured. Resolves `CustomerInfo`.                            |
| `syncPurchases()`                                                                                     | Resolves `void`.                                                |
| `syncPurchasesForResult()`                                                                            | Configured. Resolves `{ customerInfo }`.                        |
| `syncAmazonPurchase(options)`                                                                         | Android only. Resolves `void`.                                  |
| `syncObserverModeAmazonPurchase(…)`                                                                   | Deprecated: use `syncAmazonPurchase`.                           |
| `recordPurchase(productID)`                                                                           | iOS 15+, `MY_APP` only. Resolves a `PurchasesStoreTransaction`. |

## Store UI

| Method                                          | Returns                          | Notes                           |
| ----------------------------------------------- | -------------------------------- | ------------------------------- |
| `canMakePayments(features?)`                    | `Promise<boolean>`               | `features` is Android only.     |
| `showManageSubscriptions()`                     | `Promise<void>`                  | iOS only.                       |
| `presentCodeRedemptionSheet()`                  | `Promise<void>`                  | iOS only; no effect on Android. |
| `beginRefundRequestForActiveEntitlement()`      | `Promise<REFUND_REQUEST_STATUS>` | iOS 15+.                        |
| `beginRefundRequestForEntitlement(entitlement)` | `Promise<REFUND_REQUEST_STATUS>` | iOS 15+.                        |
| `beginRefundRequestForProduct(product)`         | `Promise<REFUND_REQUEST_STATUS>` | iOS 15+.                        |
| `showInAppMessages(types?)`                     | `Promise<void>`                  | Configured.                     |

## Web purchases

| Method                              | Returns                                  |
| ----------------------------------- | ---------------------------------------- |
| `parseAsWebPurchaseRedemption(url)` | `Promise<WebPurchaseRedemption \| null>` |
| `redeemWebPurchase(redemption)`     | `Promise<WebPurchaseRedemptionResult>`   |

## Virtual currencies

| Method                               | Returns                                       |
| ------------------------------------ | --------------------------------------------- |
| `getVirtualCurrencies()`             | `Promise<PurchasesVirtualCurrencies>`         |
| `getCachedVirtualCurrencies()`       | `Promise<PurchasesVirtualCurrencies \| null>` |
| `invalidateVirtualCurrenciesCache()` | `Promise<void>`                               |
| `spendVirtualCurrencies(options)`    | `Promise<PurchasesVirtualCurrencies>`         |

## Attributes and attribution

| Method                                                                              | Notes                                                                               |
| ----------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `setAttributes(attributes)`                                                         | `null` deletes an attribute.                                                        |
| `getAttributesForCurrentUser()`                                                     | Resolves `CustomerAttribute[]`.                                                     |
| `setEmail`, `setPhoneNumber`, `setDisplayName`, `setPushToken`                      | Reserved attributes. `null` clears.                                                 |
| `setAdjustID` … `setAirbridgeDeviceID`                                              | Integration IDs. See [the full list](../guides/attribution.md#reserved-attributes). |
| `setMediaSource`, `setCampaign`, `setAdGroup`, `setAd`, `setKeyword`, `setCreative` | Campaign attributes.                                                                |
| `collectDeviceIdentifiers()`                                                        |                                                                                     |
| `enableAdServicesAttributionTokenCollection()`                                      | iOS only; no effect on Android.                                                     |
| `setAppsFlyerConversionData(data)`                                                  |                                                                                     |
| `setAppstackAttributionParams(data)`                                                | Resolves `PurchasesOfferings`.                                                      |
| `trackCustomPaywallImpression(options)`                                             |                                                                                     |

## Ads

| Member                                                   | Notes                                                                                 |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `adTracker`                                              | A `PurchasesAdTracker`. See [Ads](../guides/virtual-currencies-and-ads.md#ad-events). |
| `getAdRewards(adUnitId)`                                 | Resolves `ConfiguredAdRewards \| null`.                                               |
| `generateRewardVerificationToken(impressionId)`          | Resolves a `RewardVerificationToken`.                                                 |
| `pollRewardVerification(clientTransactionId, metadata?)` | Resolves a `RewardVerificationResult`.                                                |
