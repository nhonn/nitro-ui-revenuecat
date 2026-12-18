/** How Google Play replaces an old subscription, as `STORE_REPLACEMENT_MODE`. */
export type NitroStoreReplacementMode =
  | 'WITHOUT_PRORATION'
  | 'WITH_TIME_PRORATION'
  | 'CHARGE_FULL_PRICE'
  | 'CHARGE_PRORATED_PRICE'
  | 'DEFERRED'
