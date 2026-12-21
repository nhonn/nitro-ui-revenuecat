---
title: Example app
description: Run the NitroUI example that calls the API.
---

# Example app

[`example`](https://github.com/nhonn/nitro-ui-revenuecat/tree/master/example) is a NitroUI app that configures the SDK, shows the current offering and customer info, and presents the paywall and Customer Center.

## Set the API key

The example calls `Purchases.configure()` without a key, so the SDK reads it from the environment. Copy `example/.env.example` to `example/.env.local` and put your RevenueCat public SDK keys in it:

```sh title="example/.env.local"
NITRO_PUBLIC_REVENUECAT_IOS_API_KEY=test_…
NITRO_PUBLIC_REVENUECAT_ANDROID_API_KEY=test_…
```

The bundler inlines `NITRO_PUBLIC_*` values at build time, so restart the dev server after changing the key. A Test Store key (`test_…`) goes in both and works without App Store or Play Store products. `.env.local` is ignored by Git, so the key stays out of commits.

## Run it

```sh
cd example
bun run nitro-ui prepare
bun run ios --device <simulator-UDID>
bun run android --device <adb-serial>
```

## Native tests

`example/__tests__` holds [nitro-ui-harness](https://www.npmjs.com/package/nitro-ui-harness) tests that run inside the example app. From the repository root:

```sh
bun run test:ios --device "<simulator name or UDID>"
bun run test:android --device <adb-serial>
```
