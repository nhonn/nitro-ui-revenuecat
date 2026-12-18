import {
  PRORATION_MODE,
  type GoogleProductChangeInfo,
  type PurchaseParams,
  type PurchasesPackage,
  type PurchasesStoreProduct,
  type StoreProductChangeInfo,
  type SubscriptionOption,
  type UpgradeInfo,
} from '@revenuecat/purchases-typescript-internal'

/** The purchase parameters purchases-hybrid-common's `purchase(options)` reads on iOS and Android. */
export interface NativePurchaseOptions {
  productIdentifier?: string
  packageIdentifier?: string
  optionIdentifier?: string
  type?: string
  presentedOfferingContext?: object | null
  signedDiscountTimestamp?: string
  winBackOfferID?: string
  googleOldProductId?: string
  storeReplacementMode?: string
  googleIsPersonalizedPrice?: boolean
}

type ProductChangeInfo = GoogleProductChangeInfo | StoreProductChangeInfo | UpgradeInfo

const REPLACEMENT_MODE_BY_PRORATION_MODE: Partial<Record<PRORATION_MODE, string>> = {
  [PRORATION_MODE.IMMEDIATE_WITH_TIME_PRORATION]: 'WITH_TIME_PRORATION',
  [PRORATION_MODE.IMMEDIATE_AND_CHARGE_PRORATED_PRICE]: 'CHARGE_PRORATED_PRICE',
  [PRORATION_MODE.IMMEDIATE_WITHOUT_PRORATION]: 'WITHOUT_PRORATION',
  [PRORATION_MODE.IMMEDIATE_AND_CHARGE_FULL_PRICE]: 'CHARGE_FULL_PRICE',
  [PRORATION_MODE.DEFERRED]: 'DEFERRED',
}

/** The Google Play product change fields for `changeInfo`, accepting the current and deprecated shapes. */
export function productChangeOptions(
  changeInfo: ProductChangeInfo | null | undefined,
): Pick<NativePurchaseOptions, 'googleOldProductId' | 'storeReplacementMode'> {
  if (changeInfo == null) {
    return {}
  }
  const oldProductId =
    'oldProductIdentifier' in changeInfo ? changeInfo.oldProductIdentifier : changeInfo.oldSKU
  const replacementMode =
    'replacementMode' in changeInfo && changeInfo.replacementMode != null
      ? changeInfo.replacementMode
      : 'prorationMode' in changeInfo && changeInfo.prorationMode != null
        ? REPLACEMENT_MODE_BY_PRORATION_MODE[changeInfo.prorationMode]
        : undefined
  return { googleOldProductId: oldProductId, storeReplacementMode: replacementMode }
}

/** The purchase parameters for a {@link PurchasesStoreProduct}. */
export function storeProductOptions(product: PurchasesStoreProduct): NativePurchaseOptions {
  return {
    productIdentifier: product.identifier,
    type: product.productCategory ?? undefined,
    presentedOfferingContext: product.presentedOfferingContext,
  }
}

/** The purchase parameters for a {@link PurchasesPackage}. */
export function packageOptions(aPackage: PurchasesPackage): NativePurchaseOptions {
  return {
    packageIdentifier: aPackage.identifier,
    presentedOfferingContext: aPackage.presentedOfferingContext,
  }
}

/** The purchase parameters for a Google Play {@link SubscriptionOption}. */
export function subscriptionOptionOptions(option: SubscriptionOption): NativePurchaseOptions {
  return {
    productIdentifier: option.productId,
    optionIdentifier: option.id,
    presentedOfferingContext: option.presentedOfferingContext,
  }
}

/** The purchase parameters for {@link PurchaseParams}, the shape `Purchases.purchase` takes. */
export function purchaseParamsOptions(params: PurchaseParams): NativePurchaseOptions {
  const item = params.itemToPurchase
  const itemOptions =
    'product' in item && 'offeringIdentifier' in item
      ? packageOptions(item)
      : 'pricingPhases' in item && 'isBasePlan' in item
        ? subscriptionOptionOptions(item)
        : storeProductOptions(item)
  return {
    ...itemOptions,
    ...productChangeOptions(params.productChangeInfo ?? params.googleProductChangeInfo),
    googleIsPersonalizedPrice: params.googleIsPersonalizedPrice ?? undefined,
    signedDiscountTimestamp: params.discount ? String(params.discount.timestamp) : undefined,
    winBackOfferID: params.winBackOffer?.identifier,
  }
}
