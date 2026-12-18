---
title: Installation
description: Add nitro-ui-revenuecat to a NitroUI app.
---

# Installation

```sh
bun add nitro-ui-revenuecat
bun run nitro-ui prepare
```

The NitroUI CLI finds the package through its `nitro.json` and:

- generates its bindings with the app's Nitrogen;
- links its Swift package into the iOS build, which fetches `purchases-hybrid-common` and `purchases-ios-spm` through Swift Package Manager;
- links its Kotlin sources and Gradle dependencies into the Android runtime library, which resolves `com.revenuecat.purchases:purchases-hybrid-common` and `purchases-hybrid-common-ui` from Maven Central.

There is no `pod install`, no `Podfile` and no Gradle file to edit.

## Requirements

| Requirement         | Version                                                   |
| ------------------- | --------------------------------------------------------- |
| iOS                 | 16 or newer                                               |
| `nitro-ui-core`     | 0.6.1 or newer                                            |
| `nitro-ui-renderer` | 0.6.1 or newer                                            |
| `react`             | Any version your NitroUI release supports                 |
| Android             | A `FragmentActivity` host, which NitroUI already provides |

## Match nitro-core

The package depends on `nitro-core` `1.0.0-alpha.nightly.137.gd4793c40b8b8` exactly. The NitroUI CLI requires every module to resolve the same `nitro-core` as the SDK, and this pin matches NitroUI 0.6.1.

An app whose NitroUI release pins another nightly must override both packages in its `package.json` to that nightly:

```json title="package.json"
{
  "overrides": {
    "nitro-core": "1.0.0-alpha.nightly.137.gd4793c40b8b8",
    "nitrogen": "1.0.0-alpha.nightly.137.gd4793c40b8b8"
  }
}
```

Run `bun install` and `bun run nitro-ui prepare` again after changing the overrides.

## Store setup

The package does not replace RevenueCat's store setup. Before you sell anything:

1. Create a project in the [RevenueCat dashboard](https://app.revenuecat.com) and add an App Store and a Play Store app.
2. Create your products in App Store Connect and Google Play Console, and import them into RevenueCat.
3. Group the products into entitlements and offerings.

RevenueCat's [getting started guide](https://www.revenuecat.com/docs/getting-started/quickstart) walks through each step. To try the SDK before the stores are ready, use a **Test Store** API key (`test_…`).

On iOS, add the **In-App Purchase** capability to your app target.
