---
title: Platform differences
description: What differs between iOS and Android, and from react-native-purchases.
---

# Platform differences

## iOS only

| API                                                                                                         | On Android                                             |
| ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `setSimulatesAskToBuyInSandbox`, `enableAdServicesAttributionTokenCollection`, `presentCodeRedemptionSheet` | No effect.                                             |
| `getPromotionalOffer`, `getEligibleWinBackOffersForProduct`, `…ForPackage`                                  | Resolve `undefined`.                                   |
| `purchaseDiscountedProduct`, `purchaseDiscountedPackage`                                                    | No use: Google Play has no promotional offers to pass. |
| `purchaseProductWithWinBackOffer`, `purchasePackageWithWinBackOffer`                                        | Throw `UnsupportedPlatformError`.                      |
| `recordPurchase`, `showManageSubscriptions`, `beginRefundRequestFor…`                                       | Throw `UnsupportedPlatformError`.                      |
| `addShouldPurchasePromoProductListener`                                                                     | Never called.                                          |
| Customer Center `onRefundRequestStarted`, `onRefundRequestCompleted`                                        | Never called.                                          |
| `CustomerCenterView`'s `shouldShowCloseButton`                                                              | Ignored.                                               |

Win-back offers need iOS 18; refund requests and `recordPurchase` need iOS 15.

## Android only

| API                                                    | On iOS                            |
| ------------------------------------------------------ | --------------------------------- |
| `purchaseSubscriptionOption`, `syncAmazonPurchase`     | Throw `UnsupportedPlatformError`. |
| `productChangeInfo` and `googleIsPersonalizedPrice`    | Ignored.                          |
| `addDebugEventListener`                                | No events.                        |
| `getProducts`'s `type`, `canMakePayments`'s `features` | Ignored.                          |
| `configure`'s `store: 'AMAZON' \| 'GALAXY'`            | Ignored.                          |

## Fonts

`fontFamily` names a registered font on iOS, and font files in `assets/fonts` on Android. See [Paywalls](./paywalls.mdx#fonts).

## Differences from react-native-purchases

- There is no preview mode for Expo Go or the web: NitroUI always runs the native SDKs.
- On Android, `presentCustomerCenter` and the embedded Customer Center have no close button option, as in `react-native-purchases-ui`.
- `Purchases.setLogHandler` replaces the console logging `configure` installs by default.
- Components take NitroUI's `layout` and `style` props instead of React Native's `style`.
