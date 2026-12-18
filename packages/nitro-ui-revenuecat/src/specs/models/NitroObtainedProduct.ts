import type { NitroStoreProduct } from './NitroStoreProduct'

/** A product a checkpoint flow purchased, as `ObtainedProduct`. */
export interface NitroObtainedProduct {
  readonly product: NitroStoreProduct
}
