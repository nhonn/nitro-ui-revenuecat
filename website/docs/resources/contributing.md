---
title: Contributing
description: Set up the workspace, run the checks and open a pull request.
---

# Contributing

Bug reports, fixes and documentation improvements are welcome. Report a bug with the [bug template](https://github.com/nhonn/nitro-ui-revenuecat/issues/new/choose).

## Set up

You need [Bun](https://bun.sh) 1.5.0 or newer. iOS work needs Xcode 27; Android work needs the Android SDK and NDK that NitroUI requires.

```sh
bun install # links the workspace, generates bindings and prepares the example
```

| Path                                                   | Contents                                                |
| ------------------------------------------------------ | ------------------------------------------------------- |
| `packages/nitro-ui-revenuecat/src`                     | The TypeScript API and the Nitro specs in `src/specs`.  |
| `packages/nitro-ui-revenuecat/ios`                     | The Swift implementation.                               |
| `packages/nitro-ui-revenuecat/android/src/main/java/…` | The Kotlin implementation.                              |
| `example`                                              | A NitroUI app that calls the API, and the native tests. |
| `website`                                              | This documentation site.                                |

After changing a spec in `src/specs` or a type it imports, regenerate the bindings with `bun run specs`. Never edit `nitrogen/generated`.

## Checks

CI runs these on every pull request. Run them before you push:

```sh
bun run lint
bun run format:check # `bun run format` fixes formatting
bun run typecheck
bun run test
```

`bun run test` runs the TypeScript unit tests. Native behaviour is covered by harness tests in `example/__tests__`; see [Example app](./example-app.md#native-tests). Name tests that only apply to one platform `*.ios.harness.ts` or `*.android.harness.ts`.

## Documentation site

```sh
cd website
bun install
bun run start # dev server with hot reload
bun run build # static site in website/build
```

## Pull requests

- Keep the Swift and Kotlin implementations in step. If a behaviour differs between platforms, document it under [Platform differences](../guides/platform-differences.md).
- Add an entry under `## [Unreleased]` in `packages/nitro-ui-revenuecat/CHANGELOG.md` for user-visible changes.
- Add or update harness tests for native behaviour.

See [CONTRIBUTING.md](https://github.com/nhonn/nitro-ui-revenuecat/blob/master/CONTRIBUTING.md) for the release process.
