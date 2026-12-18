import type { NativePurchases } from './NativePurchases.nitro'

/**
 * A reserved RevenueCat customer attribute, set through {@linkcode NativePurchases.setReservedAttribute}.
 *
 * Each value maps to the purchases-hybrid-common setter of the same name, such as `email` to `setEmail`.
 */
export type ReservedAttribute =
  | 'email'
  | 'phoneNumber'
  | 'displayName'
  | 'pushToken'
  | 'adjustID'
  | 'appsflyerID'
  | 'fbAnonymousID'
  | 'mparticleID'
  | 'cleverTapID'
  | 'mixpanelDistinctID'
  | 'firebaseAppInstanceID'
  | 'tenjinAnalyticsInstallationID'
  | 'kochavaDeviceID'
  | 'singularDeviceID'
  | 'onesignalID'
  | 'onesignalUserID'
  | 'airshipChannelID'
  | 'postHogUserID'
  | 'airbridgeDeviceID'
  | 'mediaSource'
  | 'campaign'
  | 'adGroup'
  | 'ad'
  | 'keyword'
  | 'creative'
