import type { NitroInstallmentsInfo } from './NitroInstallmentsInfo'
import type { NitroIntroPrice } from './NitroIntroPrice'
import type { NitroPresentedOfferingContext } from './NitroPresentedOfferingContext'
import type { NitroProductCategory } from './NitroProductCategory'
import type { NitroProductType } from './NitroProductType'
import type { NitroStoreProductDiscount } from './NitroStoreProductDiscount'
import type { NitroSubscriptionOption } from './NitroSubscriptionOption'

/** A product from the store, as `PurchasesStoreProduct`. */
export interface NitroStoreProduct {
  readonly identifier: string
  readonly description: string
  readonly title: string
  readonly price: number
  readonly priceString: string
  readonly pricePerWeek?: number
  readonly pricePerMonth?: number
  readonly pricePerYear?: number
  readonly pricePerWeekString?: string
  readonly pricePerMonthString?: string
  readonly pricePerYearString?: string
  readonly currencyCode: string
  readonly introPrice?: NitroIntroPrice
  readonly discounts?: NitroStoreProductDiscount[]
  readonly productCategory?: NitroProductCategory
  readonly productType: NitroProductType
  readonly subscriptionPeriod?: string
  readonly defaultOption?: NitroSubscriptionOption
  readonly subscriptionOptions?: NitroSubscriptionOption[]
  readonly presentedOfferingIdentifier?: string
  readonly presentedOfferingContext?: NitroPresentedOfferingContext
  readonly installmentsInfo?: NitroInstallmentsInfo
}
