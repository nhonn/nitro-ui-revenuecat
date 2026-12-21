# nitro-ui-revenuecat

[RevenueCat](https://www.revenuecat.com) in-app purchases, subscriptions, paywalls and Customer Center for [NitroUI](https://nitro-ui.com) apps. It wraps RevenueCat's [purchases-hybrid-common](https://github.com/RevenueCat/purchases-hybrid-common) **22.0.0** (purchases-ios 5.113.0, purchases-android 11.10.1), the layer RevenueCat's own React Native, Flutter and Capacitor SDKs use, and keeps the API of `react-native-purchases` and `react-native-purchases-ui`.

## Install

```sh
bun add nitro-ui-revenuecat
bun run nitro-ui prepare
```

The NitroUI CLI finds the package through its `nitro.json`, generates its bindings with the app's Nitrogen, links its Swift package into the iOS build and its Kotlin sources and Gradle dependencies into the Android runtime library. The iOS build fetches purchases-hybrid-common and purchases-ios-spm through Swift Package Manager. Android resolves `com.revenuecat.purchases:purchases-hybrid-common` and `purchases-hybrid-common-ui` from Maven Central.

Requirements: iOS 16, `nitro-ui-core` and `nitro-ui-renderer` 0.7.0 or later, and a `FragmentActivity` on Android, which NitroUI provides.

The package depends on `nitro-core` `1.0.0-alpha.nightly.137.gd4793c40b8b8` exactly. The NitroUI CLI requires every module to resolve the same `nitro-core` as the SDK, and this pin matches NitroUI 0.7.0. An app whose NitroUI release pins another nightly must override both packages in its `package.json` to that nightly, for example:

```json
"overrides": {
  "nitro-core": "1.0.0-alpha.nightly.137.gd4793c40b8b8",
  "nitrogen": "1.0.0-alpha.nightly.137.gd4793c40b8b8"
}
```

## Purchases

```ts
import { Platform } from 'nitro-ui-core'
import { LOG_LEVEL, Purchases, type PurchasesError } from 'nitro-ui-revenuecat'

Purchases.setLogLevel(LOG_LEVEL.DEBUG)
Purchases.configure({ apiKey: Platform.OS === 'ios' ? APPLE_API_KEY : GOOGLE_API_KEY })
// or Purchases.configure() with NITRO_PUBLIC_REVENUECAT_IOS_API_KEY / _ANDROID_API_KEY in .env

const offerings = await Purchases.getOfferings()
const aPackage = offerings.current?.availablePackages[0]
if (aPackage) {
  try {
    const { customerInfo } = await Purchases.purchasePackage(aPackage)
    const isPro = 'pro' in customerInfo.entitlements.active
  } catch (error) {
    if ((error as PurchasesError).userCancelled) return
    throw error
  }
}

Purchases.addCustomerInfoUpdateListener((customerInfo) => {
  // Called whenever the customer's entitlements change.
})
```

`Purchases` has every method of `react-native-purchases`, with the same names, arguments and results, including identity, offerings and placements, every purchase variant, restores, promotional and win-back offers, refunds, Amazon sync, virtual currencies, customer attributes and attribution IDs, web purchase redemption, AppsFlyer and Appstack attribution, `Purchases.adTracker` for ad events, rewarded ad verification and custom paywall impressions. Its types and enums come from `@revenuecat/purchases-typescript-internal` 22.0.0 and are exported from this package: `CustomerInfo`, `PurchasesOffering`, `PURCHASES_ERROR_CODE` and the rest.

Failed calls reject with a `PurchasesError` that carries `code`, `readableErrorCode`, `userCancelled`, `underlyingErrorMessage` and `userInfo`. Methods that need a configured SDK throw `Purchases.UninitializedPurchasesError` before `configure`, and methods for one platform throw `Purchases.UnsupportedPlatformError` on the other.

## Paywalls and Customer Center

```tsx
import { RevenueCatUI } from 'nitro-ui-revenuecat'

const result = await RevenueCatUI.presentPaywallIfNeeded({ requiredEntitlementIdentifier: 'pro' })
await RevenueCatUI.presentCustomerCenter({
  callbacks: { onRestoreCompleted: ({ customerInfo }) => {} },
})

function PaywallScreen({ close }: { close: () => void }) {
  return (
    <RevenueCatUI.Paywall
      options={{ displayCloseButton: true }}
      onPurchaseCompleted={({ customerInfo }) => close()}
      onDismiss={close}
    />
  )
}
```

| API                                                       | Description                                                                                          |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `RevenueCatUI.presentPaywall(params)`                     | Presents a paywall and resolves with its `PAYWALL_RESULT` once it closes.                            |
| `RevenueCatUI.presentPaywallIfNeeded(params)`             | The same, only when the user lacks `requiredEntitlementIdentifier`.                                  |
| `RevenueCatUI.presentCustomerCenter(params)`              | Presents the Customer Center and resolves once it is dismissed.                                      |
| `RevenueCatUI.Paywall`                                    | An embedded paywall, with `purchaseLogic` for `purchasesAreCompletedBy: MY_APP`.                     |
| `RevenueCatUI.OriginalTemplatePaywallFooterContainerView` | Your content in a scroll view above a paywall footer that sizes itself, for original templates.      |
| `RevenueCatUI.CustomerCenterView`                         | An embedded Customer Center.                                                                         |
| `RevenueCatUI.checkpoint(identifier, onPassed, params)`   | Experimental. Runs a checkpoint and calls `onPassed` once the user may continue.                     |
| `CustomVariableValue`                                     | Values for a paywall's custom variables: `CustomVariableValue.string('Ada')`, `.number`, `.boolean`. |

The components take NitroUI's `layout` and `style` props instead of React Native's `style`, and fill their container by default. `fontFamily` names a font the app registered on iOS, and files in `assets/fonts` on Android: `name.ttf` or `name.otf`, with `_bold`, `_italic` and `_bold_italic` faces.

## Differences from react-native-purchases

- There is no preview mode for Expo Go or the web: NitroUI always runs the native SDKs.
- On Android, `presentCustomerCenter` and the embedded Customer Center have no close button option, as in `react-native-purchases-ui`.
- `Purchases.setLogHandler` replaces the console logging `configure` installs by default.

## License

MIT
