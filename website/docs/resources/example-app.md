---
title: Example app
description: Run the NitroUI example that calls the API.
---

# Example app

[`example`](https://github.com/nhonn/nitro-ui-revenuecat/tree/master/example) is a NitroUI app that configures the SDK, shows the current offering and customer info, and presents the paywall and Customer Center.

## Set the API key

The example configures the SDK only once a key is set. Put a RevenueCat public SDK key in `example/src/revenueCatApiKey.ts`:

```ts title="example/src/revenueCatApiKey.ts"
export const REVENUECAT_API_KEY = 'test_…'
```

A Test Store key (`test_…`) works on both platforms without App Store or Play Store products. Do not commit a real key.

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
