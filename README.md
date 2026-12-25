# nitro-ui-revenuecat

[![CI](https://github.com/nhonn/nitro-ui-revenuecat/actions/workflows/ci.yml/badge.svg)](https://github.com/nhonn/nitro-ui-revenuecat/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/nitro-ui-revenuecat)](https://www.npmjs.com/package/nitro-ui-revenuecat)

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE)
[![Docs](https://img.shields.io/badge/docs-nitro--ui--revenuecat-informational)](https://nitro-ui-revenuecat.otterspark.xyz)

**RevenueCat SDK for NitroUI**: in-app purchases, subscriptions, paywalls and Customer Center on iOS and Android, for apps built with [NitroUI](https://nitro-ui.com) and [Nitro Modules](https://nitro.margelo.com). It wraps RevenueCat's [purchases-hybrid-common](https://github.com/RevenueCat/purchases-hybrid-common) 22.0.0 (purchases-ios 5.113.0, purchases-android 11.10.1), the same native layer as RevenueCat's React Native, Flutter and Capacitor SDKs, and keeps the API of `react-native-purchases` and `react-native-purchases-ui`.

```sh
bun add nitro-ui-revenuecat
```

```ts
import { Purchases, RevenueCatUI } from 'nitro-ui-revenuecat'

Purchases.configure({ apiKey: REVENUECAT_API_KEY })
const offerings = await Purchases.getOfferings()
const { customerInfo } = await Purchases.purchasePackage(offerings.current!.availablePackages[0])
const isPro = 'pro' in customerInfo.entitlements.active

await RevenueCatUI.presentPaywallIfNeeded({ requiredEntitlementIdentifier: 'pro' })
```

Requires iOS 16, and `nitro-ui-core` and `nitro-ui-renderer` 0.7.0 or later. Setup and API: [documentation site](https://nitro-ui-revenuecat.otterspark.xyz) or the [package README](packages/nitro-ui-revenuecat/README.md).

## Features

- **Full `react-native-purchases` API**: offerings, placements, every purchase variant, restores, promotional and win-back offers, identity, customer attributes, attribution, virtual currencies, ad events and web purchase redemption.
- **RevenueCat Paywalls and Customer Center**: presented paywalls, embedded `Paywall` and footer components, and `CustomerCenterView`, designed in the RevenueCat dashboard.
- **Typed native bridge**: every value crosses Swift, Kotlin and TypeScript as a typed Nitro model, with no JSON bridge.
- **RevenueCat's own types**: `CustomerInfo`, `PurchasesOffering`, `PURCHASES_ERROR_CODE` and the rest, from `@revenuecat/purchases-typescript-internal`.
- **Your own StoreKit or Google Play Billing code**: `purchasesAreCompletedBy: MY_APP` lets RevenueCat track purchases your app completes.

| Path                                                           | Contents                                                                                                                                                                                                                                               |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`packages/nitro-ui-revenuecat`](packages/nitro-ui-revenuecat) | The published package: the `Purchases` and `RevenueCatUI` facades, internal Nitro specs and views, Swift and Kotlin implementations, Swift package and Gradle dependencies. See its [README](packages/nitro-ui-revenuecat/README.md).                  |
| [`website`](website)                                           | The [documentation site](https://nitro-ui-revenuecat.otterspark.xyz), built with Docusaurus: `cd website && bun install && bun run start`.                                                                                                             |
| [`example`](example)                                           | A NitroUI app that calls the API (set `NITRO_PUBLIC_REVENUECAT_IOS_API_KEY` and `_ANDROID_API_KEY` in `example/.env.local`), and the native harness tests.                                                                                             |
| [`.agents/skills`](.agents/skills)                             | Nitro and NitroUI agent skills from [margelo/react-native-skills](https://github.com/margelo/react-native-skills/tree/main/skills) and [margelo/nitro-ui](https://github.com/margelo/nitro-ui/tree/main/.agents/skills), pinned in `skills-lock.json`. |

## Develop

```sh
bun install          # links the workspace and prepares the example
bun run specs        # regenerates nitrogen/generated after a spec change
bun run lint
bun run format       # or format:check in CI
bun run typecheck
bun run test         # TypeScript unit tests
bun run test:ios     # native harness tests in the example app, on a booted simulator
bun run test:android # native harness tests in the example app, on a running emulator or device
```

See [CONTRIBUTING.md](CONTRIBUTING.md) for the native tests and pull request checklist, and the [changelog](packages/nitro-ui-revenuecat/CHANGELOG.md) for releases.

The root `overrides` pin `nitro-core` and `nitrogen` to the same nightly for the whole workspace, including the NitroUI CLI that prepares the example.

## Run the example

```sh
cd example
bun run nitro-ui prepare
bun run ios --device <simulator-UDID>
bun run android --device <adb-serial>
```

Restore the skills on a fresh clone with `bunx skills install`.

## FAQ

**How do I add RevenueCat to a NitroUI app?**
Run `bun add nitro-ui-revenuecat`, then `bun run nitro-ui prepare`. The NitroUI CLI links the Swift package and the Android Gradle dependencies. See [Installation](https://nitro-ui-revenuecat.otterspark.xyz/docs/getting-started/installation).

**Can I use `react-native-purchases` with NitroUI?**
No: `react-native-purchases` needs React Native. This package gives NitroUI apps the same API, so code and RevenueCat examples carry over. The few differences are listed in [Platform differences](https://nitro-ui-revenuecat.otterspark.xyz/docs/guides/platform-differences).

**Does it support RevenueCat Paywalls and Customer Center?**
Yes, both presented and embedded, through `RevenueCatUI`. See [Paywalls](https://nitro-ui-revenuecat.otterspark.xyz/docs/guides/paywalls) and [Customer Center](https://nitro-ui-revenuecat.otterspark.xyz/docs/guides/customer-center).

**Does it work with Expo Go or the web?**
No. NitroUI always runs the native RevenueCat SDKs on iOS and Android.

**Is this an official RevenueCat SDK?**
No. It is a community package built on RevenueCat's official purchases-hybrid-common.

Part of [OtterSpark OSS](https://oss.otterspark.xyz/).

## License

[MIT](LICENSE)
