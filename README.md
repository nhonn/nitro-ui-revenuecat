# nitro-ui-revenuecat

[![CI](https://github.com/nhonn/nitro-ui-revenuecat/actions/workflows/ci.yml/badge.svg)](https://github.com/nhonn/nitro-ui-revenuecat/actions/workflows/ci.yml)
[![npm](https://img.shields.io/npm/v/nitro-ui-revenuecat)](https://www.npmjs.com/package/nitro-ui-revenuecat)

[RevenueCat](https://www.revenuecat.com) purchases, paywalls and Customer Center for [NitroUI](https://nitro-ui.com) apps. It wraps RevenueCat's [purchases-hybrid-common](https://github.com/RevenueCat/purchases-hybrid-common) 21.12.0 with Nitro 1.0 and keeps the API of `react-native-purchases` and `react-native-purchases-ui`.

```sh
bun add nitro-ui-revenuecat
```

Requires `nitro-ui-core` and `nitro-ui-renderer` 0.6.1 or later. Setup and API: [documentation site](https://nitro-ui-revenuecat.otterspark.xyz) or the [package README](packages/nitro-ui-revenuecat/README.md).

| Path                                                           | Contents                                                                                                                                                                                                                                               |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [`packages/nitro-ui-revenuecat`](packages/nitro-ui-revenuecat) | The published package: the `Purchases` and `RevenueCatUI` facades, internal Nitro specs and views, Swift and Kotlin implementations, Swift package and Gradle dependencies. See its [README](packages/nitro-ui-revenuecat/README.md).                  |
| [`website`](website)                                           | The [documentation site](https://nitro-ui-revenuecat.otterspark.xyz), built with Docusaurus: `cd website && bun install && bun run start`.                                                                                                             |
| [`example`](example)                                           | A NitroUI app that calls the API (set `REVENUECAT_API_KEY` in `example/src/revenueCatApiKey.ts`), and the native harness tests.                                                                                                                        |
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

## License

[MIT](LICENSE)
