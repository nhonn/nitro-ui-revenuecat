---
title: Attributes and attribution
description: Customer attributes, integration IDs and attribution data.
---

# Attributes and attribution

## Custom attributes

```ts
await Purchases.setAttributes({ plan_source: 'onboarding', referrer: null })
const attributes = await Purchases.getAttributesForCurrentUser()
```

A `null` value deletes its attribute. Attributes are sent in batches; `syncAttributesAndOfferingsIfNeeded()` sends them right away.

## Reserved attributes

Each of these sets a reserved attribute RevenueCat's integrations read. Pass `null` to clear it.

| Group           | Methods                                                                                                                                                                                                                                                                                                                                  |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Contact         | `setEmail`, `setPhoneNumber`, `setDisplayName`, `setPushToken`                                                                                                                                                                                                                                                                           |
| Integration IDs | `setAdjustID`, `setAppsflyerID`, `setFBAnonymousID`, `setMparticleID`, `setCleverTapID`, `setMixpanelDistinctID`, `setFirebaseAppInstanceID`, `setTenjinAnalyticsInstallationID`, `setKochavaDeviceID`, `setSingularDeviceID`, `setOnesignalID`, `setOnesignalUserID`, `setAirshipChannelID`, `setPostHogUserID`, `setAirbridgeDeviceID` |
| Campaign        | `setMediaSource`, `setCampaign`, `setAdGroup`, `setAd`, `setKeyword`, `setCreative`                                                                                                                                                                                                                                                      |

`collectDeviceIdentifiers()` collects the device identifiers integrations use, such as the IDFV or Android ID.

## Attribution providers

| Method                                         | Description                                                                        |
| ---------------------------------------------- | ---------------------------------------------------------------------------------- |
| `enableAdServicesAttributionTokenCollection()` | iOS only. Collects Apple's AdServices token for Apple Search Ads attribution.      |
| `setAppsFlyerConversionData(data)`             | Forwards AppsFlyer conversion data. Only data whose `status` is `success` is sent. |
| `setAppstackAttributionParams(data)`           | Sets Appstack parameters and resolves the offerings they select.                   |

## Custom paywalls

If you draw your own paywall, report each impression so it shows up in RevenueCat's charts:

```ts
await Purchases.trackCustomPaywallImpression({ paywallId: 'spring_sale', offering })
```
