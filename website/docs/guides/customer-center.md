---
title: Customer Center
description: Let users manage, cancel and get help with their subscriptions.
---

# Customer Center

The [Customer Center](https://www.revenuecat.com/docs/tools/customer-center) lets users manage their subscription, restore purchases, request refunds and answer cancellation surveys, configured in the RevenueCat dashboard.

## Present it

```ts
import { RevenueCatUI } from 'nitro-ui-revenuecat'

await RevenueCatUI.presentCustomerCenter({
  callbacks: {
    onRestoreCompleted: ({ customerInfo }) => refresh(customerInfo),
    onFeedbackSurveyCompleted: ({ feedbackSurveyOptionId }) => track(feedbackSurveyOptionId),
  },
})
```

The promise resolves once the Customer Center is dismissed.

## Embed it

```tsx
<RevenueCatUI.CustomerCenterView onDismiss={goBack} shouldShowCloseButton />
```

Like the paywall, it takes NitroUI's `layout` and `style` props and fills its container by default. `shouldShowCloseButton` defaults to `true` and only applies on iOS.

## Callbacks

| Callback                       | Called with                                            |
| ------------------------------ | ------------------------------------------------------ |
| `onFeedbackSurveyCompleted`    | `{ feedbackSurveyOptionId }`                           |
| `onShowingManageSubscriptions` | nothing                                                |
| `onRestoreStarted`             | nothing                                                |
| `onRestoreCompleted`           | `{ customerInfo }`                                     |
| `onRestoreFailed`              | `{ error }`                                            |
| `onRefundRequestStarted`       | iOS only. `{ productIdentifier }`                      |
| `onRefundRequestCompleted`     | iOS only. `{ productIdentifier, refundRequestStatus }` |
| `onManagementOptionSelected`   | `{ option, url }`, `url` set only for `custom_url`     |
| `onCustomActionSelected`       | `{ actionId, purchaseIdentifier }`                     |
| `onPromotionalOfferSucceeded`  | `{ customerInfo, transaction, offerId }`               |

`option` is one of `cancel`, `custom_url`, `missing_purchase`, `refund_request`, `change_plans` or `unknown`, or a newer value the SDK adds.

:::note
On Android, neither `presentCustomerCenter` nor the embedded view has a close button option, as in `react-native-purchases-ui`.
:::
