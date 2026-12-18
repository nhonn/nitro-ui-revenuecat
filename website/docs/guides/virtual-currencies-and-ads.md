---
title: Virtual currencies and ads
description: Virtual currency balances, ad revenue events and rewarded ad verification.
---

# Virtual currencies and ads

## Virtual currencies

```ts
const { all } = await Purchases.getVirtualCurrencies()
const gems = all['GEM']?.balance ?? 0

const updated = await Purchases.spendVirtualCurrencies({
  amounts: { GEM: 50 },
  reference: `unlock-level-${levelId}`, // idempotency key
})
```

| Method                               | Description                                             |
| ------------------------------------ | ------------------------------------------------------- |
| `getVirtualCurrencies()`             | The user's balances, fetched when the cache is stale.   |
| `getCachedVirtualCurrencies()`       | The cached balances, or `null`.                         |
| `invalidateVirtualCurrenciesCache()` | Drops the cache, for example after a server-side grant. |
| `spendVirtualCurrencies(options)`    | Spends balances and resolves the updated ones.          |

## Ad events

`Purchases.adTracker` reports ad events, so ad revenue shows up next to subscriptions in RevenueCat's charts:

```ts
import { AdFormat, AdMediatorName, AdRevenuePrecision, Purchases } from 'nitro-ui-revenuecat'

const ad = {
  mediatorName: AdMediatorName.adMob,
  adFormat: AdFormat.interstitial,
  adUnitId,
  impressionId,
}

await Purchases.adTracker.trackAdDisplayed(ad)
await Purchases.adTracker.trackAdRevenue({
  ...ad,
  revenueMicros: 12_500,
  currency: 'USD',
  precision: AdRevenuePrecision.exact,
})
```

The tracker also has `trackAdLoaded`, `trackAdOpened`, `trackAdFailedToLoad`, `trackAdRewardEarnedUnverified`, `trackRewardedAdPromptShown` and `trackRewardedAdPromptAccepted`. `isEnabled()` and `setEnabled(enabled)` control whether new events are recorded; `adTrackingEnabled` in `configure` sets the starting value.

## Rewarded ads

RevenueCat can verify a rewarded ad's reward on its servers and grant an entitlement or virtual currency:

```ts
const rewards = await Purchases.getAdRewards(adUnitId) // null when none are configured

const token = await Purchases.generateRewardVerificationToken(impressionId)
showRewardedAd({ customData: token.customData })

const verification = await Purchases.pollRewardVerification(token.clientTransactionId, ad)
if (!verification.failed && verification.reward?.type === 'virtual_currency') {
  showReward(verification.reward.code, verification.reward.amount)
}
```

A `VerifiedReward` is `virtual_currency`, `entitlement`, `no_reward`, or `unsupported_reward` for a kind this SDK version does not know.
