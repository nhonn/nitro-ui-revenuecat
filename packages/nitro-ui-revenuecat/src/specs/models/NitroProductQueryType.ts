/** The kind of products `getProducts` fetches: a `PURCHASE_TYPE` or a `PRODUCT_CATEGORY`. */
export type NitroProductQueryType =
  'inapp' | 'subs' | 'NON_SUBSCRIPTION' | 'SUBSCRIPTION' | 'UNKNOWN'
