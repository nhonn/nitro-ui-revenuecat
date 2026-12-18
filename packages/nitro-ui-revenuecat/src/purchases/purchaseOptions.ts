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
import type { NitroPurchaseOptions } from '../specs/models/NitroPurchaseOptions'
import type { NitroStoreReplacementMode } from '../specs/models/NitroStoreReplacementMode'
import { toNitroPresentedOfferingContext } from './models'

type ProductChangeInfo = GoogleProductChangeInfo | StoreProductChangeInfo | UpgradeInfo

const REPLACEMENT_MODE_BY_PRORATION_MODE: Partial<
  Record<PRORATION_MODE, NitroStoreReplacementMode>
> = {
  [PRORATION_MODE.IMMEDIATE_WITH_TIME_PRORATION]: 'WITH_TIME_PRORATION',
  [PRORATION_MODE.IMMEDIATE_AND_CHARGE_PRORATED_PRICE]: 'CHARGE_PRORATED_PRICE',
  [PRORATION_MODE.IMMEDIATE_WITHOUT_PRORATION]: 'WITHOUT_PRORATION',
  [PRORATION_MODE.IMMEDIATE_AND_CHARGE_FULL_PRICE]: 'CHARGE_FULL_PRICE',
  [PRORATION_MODE.DEFERRED]: 'DEFERRED',
}

/** The Google Play product change fields for `changeInfo`, accepting the current and deprecated shapes. */
export function productChangeOptions(
  changeInfo: ProductChangeInfo | null | undefined,
): Pick<NitroPurchaseOptions, 'googleOldProductId' | 'storeReplacementMode'> {
  if (changeInfo == null) {
    return {}
  }
  const oldProductId =
    'oldProductIdentifier' in changeInfo ? changeInfo.oldProductIdentifier : changeInfo.oldSKU
  const replacementMode =
    'replacementMode' in changeInfo && changeInfo.replacementMode != null
      ? (`${changeInfo.replacementMode}` as const)
      : 'prorationMode' in changeInfo && changeInfo.prorationMode != null
        ? REPLACEMENT_MODE_BY_PRORATION_MODE[changeInfo.prorationMode]
        : undefined
  return { googleOldProductId: oldProductId, storeReplacementMode: replacementMode }
}

/** The purchase parameters for a {@link PurchasesStoreProduct}. */
export function storeProductOptions(product: PurchasesStoreProduct): NitroPurchaseOptions {
  return {
    productIdentifier: product.identifier,
    type: product.productCategory == null ? undefined : `${product.productCategory}`,
    presentedOfferingContext: toNitroPresentedOfferingContext(product.presentedOfferingContext),
  }
}

/** The purchase parameters for a {@link PurchasesPackage}. */
export function packageOptions(aPackage: PurchasesPackage): NitroPurchaseOptions {
  return {
    packageIdentifier: aPackage.identifier,
    presentedOfferingContext: toNitroPresentedOfferingContext(aPackage.presentedOfferingContext),
  }
}

/** The purchase parameters for a Google Play {@link SubscriptionOption}. */
export function subscriptionOptionOptions(option: SubscriptionOption): NitroPurchaseOptions {
  return {
    productIdentifier: option.productId,
    optionIdentifier: option.id,
    presentedOfferingContext: toNitroPresentedOfferingContext(option.presentedOfferingContext),
  }
}

/** The purchase parameters for {@link PurchaseParams}, the shape `Purchases.purchase` takes. */
export function purchaseParamsOptions(params: PurchaseParams): NitroPurchaseOptions {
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
