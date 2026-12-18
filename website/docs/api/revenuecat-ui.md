---
title: RevenueCatUI
description: Presented paywalls, Customer Center and checkpoints.
---

# RevenueCatUI

```ts
import { RevenueCatUI } from 'nitro-ui-revenuecat'
```

A static class with the API of `react-native-purchases-ui`.

## presentPaywall

```ts
RevenueCatUI.presentPaywall(params?: PresentPaywallParams): Promise<PAYWALL_RESULT>
```

Presents a paywall for `params.offering`, or the current offering, and resolves once it closes. See [Paywalls](../guides/paywalls.mdx#present-a-paywall).

| Param                | Type                | Default          |
| -------------------- | ------------------- | ---------------- |
| `offering`           | `PurchasesOffering` | Current offering |
| `displayCloseButton` | `boolean`           | `true`           |
| `fontFamily`         | `string \| null`    | The system font  |
| `customVariables`    | `CustomVariables`   |                  |
| `callbacks`          | `PaywallCallbacks`  |                  |

## presentPaywallIfNeeded

```ts
RevenueCatUI.presentPaywallIfNeeded(
  params: PresentPaywallParams & { requiredEntitlementIdentifier: string },
): Promise<PAYWALL_RESULT>
```

The same, only when the user lacks `requiredEntitlementIdentifier`. Resolves `NOT_PRESENTED` otherwise.

## presentCustomerCenter

```ts
RevenueCatUI.presentCustomerCenter(params?: { callbacks?: CustomerCenterCallbacks }): Promise<void>
```

Presents the Customer Center and resolves once it is dismissed. See [Customer Center](../guides/customer-center.md).

## checkpoint

```ts
RevenueCatUI.checkpoint(
  identifier: string,
  onPassed: (result: CheckpointResult) => void,
  params?: CheckpointParams,
): () => void
```

Experimental. Runs a checkpoint and calls `onPassed` once the user may continue. Returns a function that stops listening. See [Checkpoints](../guides/checkpoints.md).

## setPaywallPresenter

```ts
RevenueCatUI.setPaywallPresenter(presenter: PaywallPresenter | null): void
```

Experimental. Presents checkpoint paywalls with your own navigation. `null` restores the native presentation.

## Components

| Member                                       | Description                                                     |
| -------------------------------------------- | --------------------------------------------------------------- |
| `Paywall`                                    | An embedded paywall. See [Components](./components.md#paywall). |
| `OriginalTemplatePaywallFooterContainerView` | Your content above a paywall footer.                            |
| `PaywallFooterContainerView`                 | Deprecated alias of the above.                                  |
| `CustomerCenterView`                         | An embedded Customer Center.                                    |

## Other exports

| Export                                 | Description                                                                                             |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `RevenueCatUI.PAYWALL_RESULT`          | The `PAYWALL_RESULT` enum.                                                                              |
| `CustomVariableValue`                  | `.string(v)`, `.number(v)`, `.boolean(v)`.                                                              |
| `PURCHASE_LOGIC_RESULT`                | `SUCCESS`, `CANCELLATION`, `ERROR`, for `purchaseLogic`.                                                |
| `hasEntitlement(result, id)`           | Whether a `CheckpointResult`'s customer has `id` active.                                                |
| `FLOW_PRESENTATION_MODE`               | `DEFAULT`, `MODAL_FULL_SCREEN`, `MODAL_SHEET`.                                                          |
| `PAYWALL_PRESENTATION_RESULT`          | `CONTINUED`, `CLOSED`, `NAVIGATED_BACK`.                                                                |
| `convertCustomVariablesToNativeMap(v)` | Converts custom variables to plain values. `convertCustomVariablesToStringMap` is its deprecated alias. |
