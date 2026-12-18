---
title: Checkpoints
description: Let RevenueCat decide when to show a flow, such as a paywall. Experimental.
---

# Checkpoints

:::warning Experimental
Checkpoints may change or be removed in a future release.
:::

A checkpoint is a point in your app, such as "export a video", where RevenueCat decides whether to show a flow first. You call `checkpoint` with its identifier; RevenueCat shows the flow configured for it, if any, and calls `onPassed` once the user may continue.

```ts
import { hasEntitlement, RevenueCatUI } from 'nitro-ui-revenuecat'

const stop = RevenueCatUI.checkpoint('export_video', (result) => {
  if (hasEntitlement(result, 'pro')) exportInHighQuality()
  else exportWithWatermark()
})

// When the screen unmounts:
stop()
```

`result.flow` is `null` when the checkpoint passed without showing anything; otherwise it lists the entitlements and products the user obtained. `result.customer` is the up-to-date `CustomerInfo`.

`checkpoint` is also exported on its own, as are `hasEntitlement`, `setPaywallPresenter`, `FLOW_PRESENTATION_MODE` and `PAYWALL_PRESENTATION_RESULT`.

## Options

| Option               | Description                                                                                        |
| -------------------- | -------------------------------------------------------------------------------------------------- |
| `customVariables`    | Values for the flow's [custom variables](./paywalls.mdx#custom-variables).                         |
| `presentationMode`   | `FLOW_PRESENTATION_MODE.DEFAULT`, `MODAL_FULL_SCREEN` or `MODAL_SHEET`.                            |
| `errorDialogFactory` | Decides how to report a `CheckpointError`: `{ type: 'show', dialog }`, `useDefault` or `suppress`. |
| `paywallPresenter`   | Presents the paywall yourself. `null` forces the native presentation.                              |

## Present the paywall yourself

To show a checkpoint's paywall in your own navigation, register a presenter. It receives the offering and must call `completion` exactly once, after the paywall is gone:

```tsx
import { PAYWALL_PRESENTATION_RESULT, setPaywallPresenter } from 'nitro-ui-revenuecat'

setPaywallPresenter(({ offering, customVariables }, completion) => {
  navigation.push('Paywall', {
    offering,
    onClose: (purchased: boolean) =>
      completion(
        purchased ? PAYWALL_PRESENTATION_RESULT.CONTINUED : PAYWALL_PRESENTATION_RESULT.CLOSED,
      ),
  })
})
```

`NAVIGATED_BACK` ends the checkpoint without passing it. A presenter that throws or rejects counts as `NAVIGATED_BACK`. A presenter passed to `checkpoint` overrides the global one.
