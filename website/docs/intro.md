---
title: Overview
slug: /
description: RevenueCat SDK for NitroUI apps. In-app purchases, subscriptions, paywalls and Customer Center on iOS and Android, with the react-native-purchases API.
---

# nitro-ui-revenuecat

[RevenueCat](https://www.revenuecat.com) in-app purchases, subscriptions, paywalls and Customer Center for [NitroUI](https://nitro-ui.com) apps. It wraps RevenueCat's [purchases-hybrid-common](https://github.com/RevenueCat/purchases-hybrid-common) **21.12.0** (purchases-ios 5.112.0, purchases-android 11.10.1), the layer RevenueCat's own React Native, Flutter and Capacitor SDKs use, and keeps the API of `react-native-purchases` and `react-native-purchases-ui`.

```sh
bun add nitro-ui-revenuecat
```

## What you get

| Capability              | What it does                                                                                                                  |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `Purchases`             | Every method of `react-native-purchases`, with the same names, arguments and results.                                         |
| `RevenueCatUI`          | Presented paywalls and Customer Center, and embedded `Paywall`, footer and `CustomerCenterView` components.                   |
| Typed native bridge     | Every SDK value crosses as a typed Nitro model, so error codes and model fields keep their types from Swift and Kotlin to JS. |
| RevenueCat's own types  | `CustomerInfo`, `PurchasesOffering`, `PURCHASES_ERROR_CODE` and the rest, from `@revenuecat/purchases-typescript-internal`.   |
| Tree-shakeable          | `"sideEffects": false`: an app that never uses `RevenueCatUI` leaves the paywall and Customer Center code out of its bundle.  |
| Your purchase code, too | `purchasesAreCompletedBy: MY_APP` and `purchaseLogic` let paywalls hand purchases to your own StoreKit or Billing code.       |

If you know `react-native-purchases`, you know this package: the [differences](./guides/platform-differences.md#differences-from-react-native-purchases) are few and listed.

## Requirements

- iOS 16 or newer.
- `nitro-ui-core` and `nitro-ui-renderer` 0.6.1 or newer, the package's peer dependencies.
- On Android, a `FragmentActivity`, which NitroUI provides.
- `nitro-core` `1.0.0-alpha.nightly.137.gd4793c40b8b8`, the nightly NitroUI 0.6.1 uses. See [Installation](./getting-started/installation.md#match-nitro-core) if your NitroUI release pins another.

## Next steps

1. [Install the package](./getting-started/installation.md) and let the NitroUI CLI link it.
2. [Configure the SDK](./getting-started/configuration.md) with your RevenueCat API keys.
3. Follow the [quick start](./getting-started/quick-start.md) to fetch offerings, sell a package and unlock an entitlement.
