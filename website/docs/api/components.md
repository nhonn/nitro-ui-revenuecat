---
title: Components
description: Props of the embedded paywall and Customer Center components.
---

# Components

All three components take NitroUI's shared view props, `layout` and `style` among them, instead of React Native's `style`. They fill their container unless `layout` says otherwise.

## Paywall

```tsx
<RevenueCatUI.Paywall options={…} purchaseLogic={…} onDismiss={…} {...paywallCallbacks} />
```

| Prop            | Type                           | Description                                                                              |
| --------------- | ------------------------------ | ---------------------------------------------------------------------------------------- |
| `options`       | `FullScreenPaywallViewOptions` | `offering`, `fontFamily`, `customVariables`, and `displayCloseButton` (default `false`). |
| `purchaseLogic` | `PurchaseLogic`                | Your purchase and restore code, for `MY_APP`. Read on first show.                        |
| `onDismiss`     | `() => void`                   | The paywall asked to close.                                                              |
| Callbacks       | `PaywallCallbacks`             | Every [paywall callback](../guides/paywalls.mdx#callbacks).                              |

## OriginalTemplatePaywallFooterContainerView

```tsx
<RevenueCatUI.OriginalTemplatePaywallFooterContainerView options={…} onDismiss={…}>
  {children}
</RevenueCatUI.OriginalTemplatePaywallFooterContainerView>
```

| Prop        | Type                       | Description                                                                                                                         |
| ----------- | -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `children`  | `ReactNode`                | Your content, in a scroll view above the footer.                                                                                    |
| `options`   | `FooterPaywallViewOptions` | `offering`, `fontFamily`, `customVariables`.                                                                                        |
| `onDismiss` | `() => void`               |                                                                                                                                     |
| Callbacks   |                            | The purchase and restore callbacks, without `onPurchasePackageInitiated`, `onWebCheckoutOpened`, `onUrlOpened` and `onInteraction`. |

Only original-template paywalls have a footer.

## CustomerCenterView

```tsx
<RevenueCatUI.CustomerCenterView onDismiss={…} shouldShowCloseButton {...customerCenterCallbacks} />
```

| Prop                    | Type                      | Description                                                               |
| ----------------------- | ------------------------- | ------------------------------------------------------------------------- |
| `onDismiss`             | `() => void`              | The Customer Center asked to close.                                       |
| `shouldShowCloseButton` | `boolean`                 | iOS only. Defaults to `true`.                                             |
| Callbacks               | `CustomerCenterCallbacks` | Every [Customer Center callback](../guides/customer-center.md#callbacks). |
