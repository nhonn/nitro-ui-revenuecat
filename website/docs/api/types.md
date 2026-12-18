---
title: Types
description: Where the package's types come from, and the ones it adds.
---

# Types

## From RevenueCat

The models and enums come from [`@revenuecat/purchases-typescript-internal`](https://www.npmjs.com/package/@revenuecat/purchases-typescript-internal) 21.12.0, the package `react-native-purchases` uses, and are re-exported by name:

| Kind      | Exports                                                                                                                                                                                                                                                                                                                                                                            |
| --------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Customers | `CustomerInfo`, `PurchasesEntitlementInfo`, `PurchasesEntitlementInfos`, `PurchasesSubscriptionInfo`, `CustomerAttribute`, `LogInResult`, `Storefront`                                                                                                                                                                                                                             |
| Offerings | `PurchasesOfferings`, `PurchasesOffering`, `PurchasesPackage`, `PurchasesStoreProduct`, `PurchasesStoreProductDiscount`, `SubscriptionOption`, `PricingPhase`, `Price`, `Period`, `IntroEligibility`                                                                                                                                                                               |
| Purchases | `MakePurchaseResult`, `PurchaseParams`, `PurchasesStoreTransaction`, `PurchasesPromotionalOffer`, `PurchasesWinBackOffer`, `GoogleProductChangeInfo`, `StoreProductChangeInfo`, `UpgradeInfo`                                                                                                                                                                                      |
| Errors    | `PurchasesError`, `ErrorInfo`, `PURCHASES_ERROR_CODE`, `UninitializedPurchasesError`, `UnsupportedPlatformError`, `isPurchasesError`, `normalizePurchasesError`                                                                                                                                                                                                                    |
| Enums     | `LOG_LEVEL`, `PACKAGE_TYPE`, `PRODUCT_CATEGORY`, `PRODUCT_TYPE`, `PURCHASE_TYPE`, `BILLING_FEATURE`, `STORE_REPLACEMENT_MODE`, `PRORATION_MODE`, `REFUND_REQUEST_STATUS`, `IN_APP_MESSAGE_TYPE`, `ENTITLEMENT_VERIFICATION_MODE`, `VERIFICATION_RESULT`, `STOREKIT_VERSION`, `PURCHASES_ARE_COMPLETED_BY_TYPE`, `PAYWALL_RESULT`, `INTRO_ELIGIBILITY_STATUS`, `IDENTITY_SOURCE`, … |
| Other     | `WebPurchaseRedemption`, `WebPurchaseRedemptionResult`, `PurchasesVirtualCurrencies`, `PurchasesVirtualCurrency`, `PaywallInteractionEvent`, `IdentityCredential`, `ConfiguredAdRewards`                                                                                                                                                                                           |

RevenueCat's [React Native reference](https://revenuecat.github.io/react-native-purchases-docs/) documents each field.

## Added by this package

| Type                                                                                           | Description                                                                                                     |
| ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `PurchasesConfiguration`                                                                       | RevenueCat's, plus `store` (`PLAY_STORE`, `AMAZON`, `GALAXY`) and `galaxyBillingMode`.                          |
| `SyncPurchasesResult`                                                                          | `{ customerInfo }`, from `syncPurchasesForResult`.                                                              |
| `SyncAmazonPurchaseOptions`                                                                    | `productID`, `receiptID`, `amazonUserID`, `isoCurrencyCode?`, `price?`, `purchaseTime` (ms).                    |
| `SpendVirtualCurrenciesOptions`                                                                | `amounts` by currency code, and an optional idempotency `reference`.                                            |
| `TrackCustomPaywallImpressionOptions`                                                          | `paywallId?`, `offering?`, `offeringId?`.                                                                       |
| `TrackedEvent`, `DebugEvent`                                                                   | `{ eventDictionary }`. The dictionary's fields are not a stable API.                                            |
| `PaywallCallbacks`, `CustomerCenterCallbacks`                                                  | See [Paywalls](../guides/paywalls.mdx#callbacks) and [Customer Center](../guides/customer-center.md#callbacks). |
| `PresentPaywallParams`, `PresentPaywallIfNeededParams`, `PresentCustomerCenterParams`          | Options of the `present…` methods.                                                                              |
| `FullScreenPaywallViewProps`, `FooterPaywallViewProps`, `CustomerCenterViewProps`              | Component props.                                                                                                |
| `CustomVariables`, `CustomVariableValue`                                                       | Paywall custom variables.                                                                                       |
| `PurchaseLogic`, `PurchaseLogicResult`                                                         | Your purchase code for paywalls.                                                                                |
| `CheckpointParams`, `CheckpointResult`, `FlowResult`, `CheckpointError`, `PaywallPresenter`, … | Checkpoints.                                                                                                    |
| `AdDisplayedData`, `AdRevenueData`, … `RewardVerificationResult`, `VerifiedReward`             | Ad events and rewarded ad verification.                                                                         |

And the constants `AdMediatorName`, `AdFormat`, `AdRevenuePrecision` and `AdCaptureMethod`, each accepting any other string too.
