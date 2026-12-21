# Changelog

All notable changes to `nitro-ui-revenuecat` are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html). Until 1.0, minor versions may contain breaking changes.

## [Unreleased]

## [0.2.0] - 2026-12-21

### Added

- `Purchases.configure()` without `apiKey` reads `NITRO_PUBLIC_REVENUECAT_IOS_API_KEY` or `NITRO_PUBLIC_REVENUECAT_ANDROID_API_KEY` from the app's `.env` files.

### Changed

- **Breaking:** requires `nitro-ui-core` and `nitro-ui-renderer` 0.7.0 or later.
- Wraps purchases-hybrid-common 22.0.0 (purchases-ios 5.113.0, purchases-android 11.10.1) and re-exports types from `@revenuecat/purchases-typescript-internal` 22.0.0.
- Android ships `purchases-hybrid-common-store-amazon`, which purchases-hybrid-common 22.0.0 split out of its core artifact, so `store: 'AMAZON'` keeps working.

## [0.1.1-beta.1] - 2026-12-18

Prerelease to test publishing from CI. The package code is the same as 0.1.0.

### Added

- Documentation site.
- Releases publish to npm from CI with provenance; prereleases go to the `next` dist-tag.

## [0.1.0] - 2026-12-18

### Added

- `Purchases`, with the API of `react-native-purchases`, over RevenueCat's purchases-hybrid-common 21.12.0 (purchases-ios 5.112.0, purchases-android 11.10.1).
- `RevenueCatUI`, with the API of `react-native-purchases-ui`: presented paywalls and Customer Center, the `Paywall`, `OriginalTemplatePaywallFooterContainerView` and `CustomerCenterView` components, custom variables, app purchase logic and experimental checkpoints.
- Types and enums from `@revenuecat/purchases-typescript-internal` 21.12.0.
- Typed native bridge: every SDK value crosses as a typed Nitro model, so error codes and model fields keep their types from Swift and Kotlin to JavaScript.
- Tree-shaking: the package declares `"sideEffects": false`, so an app that never uses `RevenueCatUI` leaves the paywall and Customer Center code out of its bundle.

[Unreleased]: https://github.com/nhonn/nitro-ui-revenuecat/compare/v0.2.0...HEAD
[0.2.0]: https://github.com/nhonn/nitro-ui-revenuecat/compare/v0.1.1-beta.1...v0.2.0
[0.1.1-beta.1]: https://github.com/nhonn/nitro-ui-revenuecat/compare/v0.1.0...v0.1.1-beta.1
[0.1.0]: https://github.com/nhonn/nitro-ui-revenuecat/releases/tag/v0.1.0
