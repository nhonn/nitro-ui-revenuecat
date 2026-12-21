---
title: Configuration
description: Configure the RevenueCat SDK once, at startup.
---

# Configuration

Call `Purchases.configure` once, as early as possible, before any other method:

```ts
import { Platform } from 'nitro-ui-core'
import { LOG_LEVEL, Purchases } from 'nitro-ui-revenuecat'

const APPLE_API_KEY = 'appl_…'
const GOOGLE_API_KEY = 'goog_…'

if (__DEV__) Purchases.setLogLevel(LOG_LEVEL.DEBUG)
Purchases.configure({ apiKey: Platform.OS === 'ios' ? APPLE_API_KEY : GOOGLE_API_KEY })
```

Use the **public** SDK keys from your RevenueCat project settings, one per platform. A Test Store key (`test_…`) works on both platforms.

Or leave `apiKey` out and put the keys in the app's `.env` files, which NitroUI inlines at build time:

```sh title=".env.local"
NITRO_PUBLIC_REVENUECAT_IOS_API_KEY=appl_…
NITRO_PUBLIC_REVENUECAT_ANDROID_API_KEY=goog_…
```

```ts
Purchases.configure()
```

`configure` reads the current platform's key; an empty value counts as unset. For a Test Store key, put it in both.

Methods that need a configured SDK throw `Purchases.UninitializedPurchasesError` until `configure` has run. `Purchases.isConfigured()` tells you whether it has.

## Options

`configure` takes RevenueCat's `PurchasesConfiguration`. The common options:

| Option                                 | Description                                                                                                                           |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `apiKey`                               | Required. The public SDK key for this platform.                                                                                       |
| `appUserID`                            | Your own user ID. Omit it to start with an anonymous user and [log in](../guides/identity.md) later.                                  |
| `purchasesAreCompletedBy`              | `REVENUECAT` by default. Pass `{ type: MY_APP, storeKitVersion }` when [your app completes purchases](../guides/my-app-purchases.md). |
| `storeKitVersion`                      | iOS only. `STOREKIT_VERSION.DEFAULT`, `STOREKIT_1` or `STOREKIT_2`.                                                                   |
| `entitlementVerificationMode`          | `ENTITLEMENT_VERIFICATION_MODE.DISABLED` or `INFORMATIONAL`, for signed `CustomerInfo`.                                               |
| `shouldShowInAppMessagesAutomatically` | Whether the SDK shows store messages, such as billing issues, on its own.                                                             |
| `diagnosticsEnabled`                   | Sends SDK diagnostics to RevenueCat.                                                                                                  |
| `preferredUILocaleOverride`            | The locale paywalls and Customer Center use instead of the device's.                                                                  |
| `userDefaultsSuiteName`                | iOS only. The `UserDefaults` suite the SDK caches in, for app groups.                                                                 |
| `store`                                | Android only. `PLAY_STORE` (the default), `AMAZON` or `GALAXY`. `GALAXY` needs purchases-hybrid-common's Galaxy Store module.         |
| `galaxyBillingMode`                    | The Galaxy Store billing mode, read only when `store` is `GALAXY`.                                                                    |
| `dangerousSettings`                    | Escape hatches, such as `forceAllowTestStoreInReleaseBuilds`. Never ship a store build with it.                                       |

The deprecated `useAmazon: true` still selects the Amazon Appstore.

## Logging

`configure` sends the SDK's logs to the console unless you installed a handler first:

```ts
import { LOG_LEVEL, Purchases } from 'nitro-ui-revenuecat'

Purchases.setLogLevel(LOG_LEVEL.WARN)
Purchases.setLogHandler((level, message) => {
  myLogger.log(level, `[RevenueCat] ${message}`)
})
```

`setLogHandler` replaces the console logging, so call it before `configure` if you never want console output.

## Before configure

A few methods take effect only before `configure`:

- `Purchases.setProxyURL(url)` routes the SDK's requests through your proxy.
- `Purchases.setLogLevel` and `Purchases.setLogHandler` can run at any time, but set them first to see the configuration logs.

## After configure

- `Purchases.setPurchasesAreCompletedBy(type, storeKitVersion)` changes who completes purchases.
- `Purchases.overridePreferredLocale(locale)` changes the paywall and Customer Center locale; `null` restores the device locale.
- `Purchases.setSimulatesAskToBuyInSandbox(true)` simulates Ask to Buy in the iOS sandbox.
